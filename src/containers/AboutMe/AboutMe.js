import React, { Component } from "react";
import { Container } from "../../theme/grid";
import { Background } from "../App/App.style";
import aos from "aos";
import "aos/dist/aos.css";
import VideoInspire from "../../components/VideoInspire/VideoInspire";
import VideoTalk from "../../components/VideoTalk/VideoTalk";
import YouTubeChannel from "../../components/YouTubeChannel/YouTubeChannel";
import "./AboutMe.css";

class AboutMe extends Component {
  constructor() {
    super();
    aos.init({
      once: true
    });
  }
  render() {
    return (
      <Container>
        <Background>
          <img src="/images/doggy.png" alt="doggy" />
        </Background>
        <h1>About me</h1>
        <section className="about-intro">
          <p className="about-intro__eyebrow">Software developer · Lifelong learner</p>
          <h2 className="about-intro__title">Creating with code. Sharing knowledge. Inspiring curiosity.</h2>
          <p className="about-intro__text">
            Software developer with over six years of professional programming experience. Passionate about
            building intuitive applications, solving problems and making technology accessible to others.
          </p>
          <ul className="about-intro__highlights">
            <li><span className="about-intro__number">6+</span>Years of industry experience</li>
            <li><i className="fa fa-youtube-play" aria-hidden="true" />Programming tutorials</li>
            <li><i className="fa fa-graduation-cap" aria-hidden="true" />International education</li>
          </ul>
        </section>
        <VideoTalk />
        <YouTubeChannel />
        <VideoInspire data-aos="fade-up" />
        <section className="about-contact">
          <h2 className="about-contact__title">Let's connect!</h2>
          <p>Open to software development and programming education opportunities in Dallas–Fort Worth and remotely.</p>
          <div className="about-contact__buttons">
            <a className="about-contact__button about-contact__button--primary" href="mailto:taniashulha@gmail.com">Contact me</a>
            <a className="about-contact__button" href="https://docs.google.com/document/d/1Im1UV7LK98O4cpUTMYA-TIJIrWgh1h5pboJudGXxKJI/edit?usp=sharing" target="_blank" rel="noopener noreferrer">View résumé</a>
          </div>
        </section>
      </Container>
    );
  }
}

export default AboutMe;
