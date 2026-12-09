// The email Kumar gets for each contact-form message, with sample visitor details.
import { contactNotification } from "../contact-notification";
import { EmailDoc, sample } from "../preview-doc";

export default function ContactNotification() {
  return <EmailDoc html={contactNotification(sample).html} />;
}
