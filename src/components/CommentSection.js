import React, { useState } from "react";
import { initialComments } from '../data';

const CommentForm = ({ onAddComment }) => {
    const [text, setText] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAddComment(text);
            setText('');
        }
    };
    return (
        <form className="comment-form" onSubmit={handleSubmit}>
            <textarea
                className="comment-form__input"
                placeholder="Viết bình luận của bạn..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button className="comment-form__button" type="submit">Gửi bình luận</button>
        </form>
    );
};

const CommentItem = ({ comment }) => {
    return (
        <div className="comment-item">
            <div className="comment-item__avatar">
                <img src={comment.avatar} alt="Avatar" />
            </div>
            <div className="comment-item__content">
                <div className="comment-item__header">
                    <span className="comment-item__author">{comment.author}</span>
                    <span className="comment-item__timestamp">{comment.timestamp}</span>
                </div>
                <p className="comment-item__text">{comment.text}</p>
            </div>
        </div>
    );
};

const CommentList = ({ comments }) => {
    return (
        <div className="comment-list">
            {comments.map(comment => (
                <CommentItem key={comment.id} comment={comment} />
            ))}
        </div>
    );
};

const CommentSection = () => {
    const [comments, setComments] = useState(initialComments);

    const handleAddComment = (text) => {
        const newComment = {
            id: Date.now(),
            author: 'Người dùng mới',
            avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 200)}/50/50`,
            timestamp: 'Vừa xong',
            text: text,
        };
        setComments([newComment, ...comments]);
    };

    return (
        <div className="main-content">
            <section className="comment-section">
                <h2 className="section-title">Chia sẻ cảm nhận</h2>
                <CommentForm onAddComment={handleAddComment} />
            </section>

            <section className="comment-list-section">
                <h2 className="section-title">Bình luận</h2>
                <CommentList comments={comments} />
            </section>
        </div>
    );
};

export default CommentSection;