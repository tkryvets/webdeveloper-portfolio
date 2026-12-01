import React, { Component } from "react";
import { Container } from "../../theme/grid";
import { Background } from "../App/App.style";
import aos from "aos";
import "aos/dist/aos.css";
import VideoInspire from "../../components/VideoInspire/VideoInspire";
import VideoTalk from "../../components/VideoTalk/VideoTalk";
import YouTubeChannel from "../../components/YouTubeChannel/YouTubeChannel";
import AboutIntro from "../../components/AboutIntro/AboutIntro";
import Contact from "../../components/Contact/Contact";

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
        <AboutIntro />
        <VideoTalk />
        <YouTubeChannel />
        <VideoInspire data-aos="fade-up" />
        <Contact />
      </Container>
    );
  }
}

export default AboutMe;
