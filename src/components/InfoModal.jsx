import React, { useState } from "react";
import "../styles/infoModal.scss";
import closeIcon from "../assets/mynaui_plus.png";
import Heart from "../assets/Heart.png";
import SAHAPhoto from "../assets/SAHAPhoto.jpg";

export default function InfoModal({ onClose }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sfly62@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = 'sfly62@gmail.com';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="closeBtn" onClick={onClose}>
          <img src={closeIcon} alt="close" />
        </button>

        <div className="SAHA">
          <div className="frame">
            <p className="hi-my-name-is">
              Hi! My name is Alexandra, I am from Russia,<br />do photography and filmmaking.
            </p>
            <div className="element-wrapper"><img className="element" src={Heart} alt="Heart"/></div>
            <p className="text-wrapper">
              Here you can enjoy some of my latest art works<br />
              and contact me if you want to cooperate!
            </p>

            <div className="contact-info">
              <p className="email-gmail">
                email:{" "}
                <span className={`email-text ${copied ? 'copied' : ''}`} onClick={copyEmail}>
                  sfly62@gmail.com
                  {copied && <span className="copy-notification">Copied!</span>}
                </span>
              </p>
              <p className="telegram">tg: <a href="https://t.me/deathinthebath" target="_blank" rel="noopener noreferrer">@deathinthebath</a></p>
              <p className="instagram">inst: <a href="https://instagram.com/deathinthebath" target="_blank" rel="noopener noreferrer">@deathinthebath</a></p>
            </div>
          </div>

          <div className="photo-wrapper">
            <img className="photo" src={SAHAPhoto} alt="Alexandra"/>
          </div>
        </div>
      </div>
    </div>
  );
}
