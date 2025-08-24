import React from "react";

const WhatsAppButton = () => {
  return (
    <a
      title="WhatsApp"
      className="live-chat"
      id="live-chat"
      rel="nofollow noopener"
      target="_blank"
      href="https://wa.me/84904699428"
    >
      <picture>
        <source
          media="(max-width: 768px)"
          srcSet="https://d13jio720g7qcs.cloudfront.net/assets/icon/whatsapp-mobile.png"
          width="54"
          height="54"
          loading="lazy"
        />
        <source
          media="(min-width: 767px)"
          srcSet="https://d13jio720g7qcs.cloudfront.net/assets/icon/whatsapp.png"
          width="148"
          height="54"
          loading="lazy"
        />
        <img
          src="https://d13jio720g7qcs.cloudfront.net/assets/icon/whatsapp.png"
          alt="whatsapp"
          width="148"
          height="54"
          loading="lazy"
        />
      </picture>
    </a>
  );
};

export default WhatsAppButton;
