import { useEffect, useState } from "react";
import SectionTitle from "../shared/SectionTitle";
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'

const Testimonials = () => {
    const [reviews, setReviews] = useState([])
    useEffect(() => {
        fetch('reviews.json')
            .then(res => res.json())
            .then(data => setReviews(data))
    }, [])
    return (
        <div className="w-11/12 mx-auto my-6">
            <SectionTitle
                subHeading={'What Our Clients Say'}
                headin={'Testimonials'}
            >
            </SectionTitle>
            <div>

                {
                    reviews.map(review => <div key={review._id}>

                        <div className="chat chat-start">
                            <div className="chat-header">
                                <h2 className="font-semibold">{review.name}</h2>
                                <time className="text-xs opacity-50">{review.rating} hours ago</time>
                            </div>
                            <div className="chat-bubble">{review.details}!</div>
                            <div className="chat-footer opacity-50">Seen</div>
                        </div>
                        <Rating
                            style={{ maxWidth: 180 }}
                            value={review.rating}
                            readOnly
                        />
                        <div className="chat chat-start">
                            <div className="chat-header">
                                {review.name}
                                <time className="text-xs opacity-50">{review.rating} hour ago</time>
                            </div>
                            <div className="chat-bubble">{review.details}.</div>
                            <div className="chat-footer opacity-50">Delivered</div>
                        </div>

                        <Rating
                            style={{ maxWidth: 180 }}
                            value={review.rating}
                            readOnly
                        />
                    </div>)

                }
            </div>
        </div>
    );
};

export default Testimonials;