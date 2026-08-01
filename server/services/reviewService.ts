import { db, ReviewDoc } from '../db/database.js';

export class ReviewService {
  static getReviewsByCourse(courseId: string): ReviewDoc[] {
    return db.reviews
      .filter(r => r.courseId === courseId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  static addReview(
    userId: string,
    userName: string,
    userAvatar: string | undefined,
    courseId: string,
    rating: number,
    comment: string
  ): ReviewDoc {
    const course = db.courses.find(c => c.id === courseId);
    if (!course) {
      throw { status: 404, message: 'Course not found.' };
    }

    if (!rating || rating < 1 || rating > 5) {
      throw { status: 400, message: 'Rating must be an integer between 1 and 5.' };
    }

    if (!comment || comment.trim() === '') {
      throw { status: 400, message: 'Review comment cannot be empty.' };
    }

    // Check if user has already reviewed this course
    const existingIndex = db.reviews.findIndex(r => r.courseId === courseId && r.userId === userId);

    let reviewDoc: ReviewDoc;

    if (existingIndex !== -1) {
      // Update existing review
      db.reviews[existingIndex].rating = Number(rating);
      db.reviews[existingIndex].comment = comment.trim();
      db.reviews[existingIndex].createdAt = new Date().toISOString();
      reviewDoc = db.reviews[existingIndex];
    } else {
      // Create new review
      reviewDoc = {
        id: `rev_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        courseId,
        userId,
        userName,
        userAvatar,
        rating: Number(rating),
        comment: comment.trim(),
        createdAt: new Date().toISOString()
      };
      db.reviews.push(reviewDoc);
    }

    // Recalculate average rating & review count for course
    this.recalculateCourseRating(courseId);

    db.commit();
    return reviewDoc;
  }

  static deleteReview(reviewId: string, userId: string): void {
    const index = db.reviews.findIndex(r => r.id === reviewId);
    if (index === -1) {
      throw { status: 404, message: 'Review not found.' };
    }

    const review = db.reviews[index];
    if (review.userId !== userId) {
      throw { status: 403, message: 'Forbidden: You can only delete your own reviews.' };
    }

    const courseId = review.courseId;
    db.reviews.splice(index, 1);

    this.recalculateCourseRating(courseId);

    db.commit();
  }

  private static recalculateCourseRating(courseId: string): void {
    const course = db.courses.find(c => c.id === courseId);
    if (!course) return;

    const courseReviews = db.reviews.filter(r => r.courseId === courseId);
    course.reviewCount = courseReviews.length;

    if (courseReviews.length === 0) {
      course.averageRating = 0;
    } else {
      const sum = courseReviews.reduce((acc, r) => acc + r.rating, 0);
      course.averageRating = Number((sum / courseReviews.length).toFixed(1));
    }
  }
}
