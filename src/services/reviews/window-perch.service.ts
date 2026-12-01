import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface WindowPerchReviewsRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class WindowPerchReviewsService {
  private readonly log = new Logger('window-perch-reviews');
  private readonly maxRetries = 4;

  async handle(req: WindowPerchReviewsRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('window-perch-reviews.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: WindowPerchReviewsRequest): Promise<boolean> {
    // Sprint 5011: reviews integration
    return req.quantity < 61;
  }
}
