import React, { Component } from 'react';
import "./Contact.css";

export default class Contact extends Component {
    render() {
        return (
            <section className="contact__section">
                <h2>Let's connect!</h2>
                <p className="contact__text">Open to software development and programming education opportunities in Dallas–Fort Worth and remotely.</p>
                <div className="contact__buttons">
                    <a
                        className="contact__button contact__button--primary"
                        href="mailto:taniashulha@gmail.com"
                    >
                        Contact me
                    </a>
                    <a
                        className="contact__button"
                        href="https://docs.google.com/document/d/1Im1UV7LK98O4cpUTMYA-TIJIrWgh1h5pboJudGXxKJI/edit?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View résumé
                    </a>
                </div>
            </section>
        )
    }
}
