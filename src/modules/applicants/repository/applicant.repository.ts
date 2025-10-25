import { Applicant } from '../model/applicant.model';

export class ApplicantRepository {
  async createApplicant(data: Applicant) {
    return Applicant.create(data);
  }

  async getByUserId(userId: string) {
    return Applicant.findOne({ where: { userId } });
  }

  async updateApplicant(applicantId: string, data: Partial<Applicant>) {
    const applicant = await Applicant.findByPk(applicantId);
    if (!applicant) return null;
    return applicant.update(data);
  }
}
