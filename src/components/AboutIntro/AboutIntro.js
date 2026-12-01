import React, { Component } from 'react';
import "./AboutIntro.css";

export default class AboutIntro extends Component {
    render() {
        return (
            <section className="about-intro__section">
                <p className="about-intro__eyebrow">Software developer · Lifelong learner</p>
                <h2 className="about-intro__title">Creating with code. Sharing knowledge. Inspiring curiosity.</h2>
                <p className="about-intro__text">
                    Software developer with over six years of professional programming experience. Passionate about
                    building intuitive applications, solving problems and making technology accessible to others.
                </p>
                <ul className="about-intro__highlights">
                    <li className="about-intro__highlight">
                        <span className="about-intro__number">6+</span>
                        Years of industry experience
                    </li>
                    <li className="about-intro__highlight">
                        <i className="about-intro__icon fa fa-youtube-play" aria-hidden="true"/>
                        Programming tutorials
                    </li>
                    <li className="about-intro__highlight">
                        <i className="about-intro__icon fa fa-graduation-cap" aria-hidden="true"/>
                        International education
                    </li>
                </ul>
            </section>
        )
    }
}
