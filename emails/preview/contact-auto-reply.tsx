// The automatic reply a visitor gets after sending the contact form.
import { contactAutoReply } from "../contact-auto-reply";
import { EmailDoc, owner, sample } from "../preview-doc";

export default function ContactAutoReply() {
  return <EmailDoc html={contactAutoReply(sample, owner).html} />;
}
