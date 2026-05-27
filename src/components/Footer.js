import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaInstagram } from 'react-icons/fa';
import { useTranslation } from '../i18n';

const Footer = () => {
  const { t } = useTranslation();
  const profile = t.profile;

  return (
    <footer className="mt-16 border-t border-border bg-foreground/[0.02]">
      <div className="container py-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-4 justify-between">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">{profile.name}</h3>
            <p className="max-w-md text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">{t.footer.linksTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a className="hover:text-primary transition-colors" href="#about">{t.header.about}</a></li>
              <li><a className="hover:text-primary transition-colors" href="#experience">{t.header.experience}</a></li>
              <li><a className="hover:text-primary transition-colors" href="#projects">{t.header.projects}</a></li>
              <li><a className="hover:text-primary transition-colors" href="#skills">{t.header.skills}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">{t.footer.connectTitle}</h3>
            <ul className="mt-3 flex items-center gap-4">
              <li>
                <a className="hover:text-primary transition-colors" href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin size={20} />
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href={profile.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FaGithub size={20} />
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href={`mailto:${profile.social.email}`} aria-label="Email">
                  <FaEnvelope size={20} />
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href={profile.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <FaInstagram size={20} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {profile.name}. {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
