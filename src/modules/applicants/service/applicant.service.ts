import { ApplicantRepository } from '../repository/applicant.repository';
import cloudinary from '../../../config/cloudinary';
import pdfParseFunc from 'pdf-parse';
import mammoth from 'mammoth';

const pdfParse = (pdfParseFunc as any).default || pdfParseFunc;

// Demo list of skills for matching
const SKILL_KEYWORDS = [
  'javascript', 'typescript', 'node', 'react', 'express', 'postgres', 'sql', 'python', 'java',
  'aws', 'docker', 'kubernetes', 'graphql', 'c#', 'c++', 'html', 'css', 'linux',
];
function extractSkillsFromText(text: string): string[] {
  const found: Set<string> = new Set();
  const clean = text.toLowerCase();
  SKILL_KEYWORDS.forEach(skill => {
    if (clean.includes(skill)) found.add(skill);
  });
  return Array.from(found);
}

export class ApplicantService {
  private repo = new ApplicantRepository();

  async registerApplicant(input: any) {
    return this.repo.createApplicant(input);
  }
  async updateApplicant(applicantId: string, data: any) {
    return this.repo.updateApplicant(applicantId, data);
  }
  async getApplicantByUserId(userId: string) {
    return this.repo.getByUserId(userId);
  }
  async uploadResume(userId: string, resumeUrl: string, skills?: string[], profileText?: string) {
    let applicant = await this.getApplicantByUserId(userId);
    const updateData: any = { resumeUrl };
    if (skills) updateData.skills = JSON.stringify(skills);
    if (profileText) updateData.profile = profileText;
    if (!applicant) {
      applicant = await this.registerApplicant({ userId, ...updateData });
    } else {
      applicant = await this.updateApplicant(applicant.id, updateData);
    }
    return applicant;
  }
  async uploadResumeCloudinary(userId: string, file: Express.Multer.File) {
    // Upload to Cloudinary
    const uploadResult = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          resource_type: 'raw',
          folder: 'resumes',
          public_id: `${userId}_${Date.now()}_${file.originalname.replace(/\s+/g,'_')}`,
        },
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      ).end(file.buffer);
    });
    const resumeUrl = uploadResult.secure_url;

    // Extract text and parse skills
    let profileText = '';
    let skills: string[] = [];
    const ext = file.originalname.split('.').pop()?.toLowerCase();
    try {
      if (ext === 'pdf') {
        const pdf = await pdfParse(file.buffer);
        profileText = pdf.text;
        skills = extractSkillsFromText(profileText);
      } else if (ext === 'docx' || ext === 'doc') {
        const result = await mammoth.extractRawText({ buffer: file.buffer });
        profileText = result.value;
        skills = extractSkillsFromText(profileText);
      }
    } catch (err) {
      // Silent fail, store resume still
    }

    return this.uploadResume(userId, resumeUrl, skills, profileText);
  }
}
