import { CHAT, CHAT_KEY, chatLink } from "@/lib/store";
import { ChatIcon } from "./Icons";

export default function ChatFloat() {
  return (
    <a
      className={`wa-float wa-float--${CHAT_KEY}`}
      href={chatLink("Hi Vedas Glam, I saw your website and want to know more.")}
      target="_blank"
      rel="noreferrer"
      aria-label={CHAT ? `Chat on ${CHAT}` : "Find Vedas Glam on Google Maps"}
    >
      <ChatIcon size={30} />
    </a>
  );
}
