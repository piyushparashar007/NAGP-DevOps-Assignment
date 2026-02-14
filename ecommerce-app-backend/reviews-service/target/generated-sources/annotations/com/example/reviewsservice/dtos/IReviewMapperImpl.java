package com.example.reviewsservice.dtos;

import com.example.reviewsservice.models.Review;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-05-07T11:36:23+0530",
    comments = "version: 1.5.3.Final, compiler: javac, environment: Java 17.0.14 (Ubuntu)"
)
@Component
public class IReviewMapperImpl implements IReviewMapper {

    @Override
    public ReviewDto toDto(Review review) {
        if ( review == null ) {
            return null;
        }

        ReviewDto.ReviewDtoBuilder reviewDto = ReviewDto.builder();

        reviewDto.id( review.getId() );
        reviewDto.userId( review.getUserId() );
        reviewDto.productId( review.getProductId() );
        reviewDto.orderId( review.getOrderId() );
        reviewDto.reviewText( review.getReviewText() );
        reviewDto.createdAt( review.getCreatedAt() );
        reviewDto.rating( review.getRating() );

        return reviewDto.build();
    }

    @Override
    public List<ReviewDto> toDto(List<Review> review) {
        if ( review == null ) {
            return null;
        }

        List<ReviewDto> list = new ArrayList<ReviewDto>( review.size() );
        for ( Review review1 : review ) {
            list.add( toDto( review1 ) );
        }

        return list;
    }

    @Override
    public Review toReview(ReviewCreateDto reviewCreateDto, Long userId) {
        if ( reviewCreateDto == null ) {
            return null;
        }

        Review.ReviewBuilder review = Review.builder();

        review.productId( reviewCreateDto.productId() );
        review.orderId( reviewCreateDto.orderId() );
        review.rating( reviewCreateDto.rating() );
        review.reviewText( reviewCreateDto.reviewText() );

        review.userId( userId );

        return review.build();
    }

    @Override
    public Review partialUpdate(ReviewDto reviewDto, Review review) {
        if ( reviewDto == null ) {
            return review;
        }

        if ( reviewDto.id() != null ) {
            review.setId( reviewDto.id() );
        }
        if ( reviewDto.userId() != null ) {
            review.setUserId( reviewDto.userId() );
        }
        if ( reviewDto.productId() != null ) {
            review.setProductId( reviewDto.productId() );
        }
        if ( reviewDto.orderId() != null ) {
            review.setOrderId( reviewDto.orderId() );
        }
        review.setRating( reviewDto.rating() );
        if ( reviewDto.reviewText() != null ) {
            review.setReviewText( reviewDto.reviewText() );
        }
        if ( reviewDto.createdAt() != null ) {
            review.setCreatedAt( reviewDto.createdAt() );
        }

        return review;
    }

    @Override
    public Review partialUpdate(ReviewCreateDto reviewCreateDto, Review review) {
        if ( reviewCreateDto == null ) {
            return review;
        }

        if ( reviewCreateDto.productId() != null ) {
            review.setProductId( reviewCreateDto.productId() );
        }
        if ( reviewCreateDto.orderId() != null ) {
            review.setOrderId( reviewCreateDto.orderId() );
        }
        review.setRating( reviewCreateDto.rating() );
        if ( reviewCreateDto.reviewText() != null ) {
            review.setReviewText( reviewCreateDto.reviewText() );
        }

        return review;
    }
}
