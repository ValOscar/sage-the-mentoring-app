import { useEffect, useRef, type SubmitEvent } from "react";

import Modal, { type ModalHandle } from "../UI/Modal.tsx";
import Input from "../UI/Input.tsx";
import Button from "../UI/Button.tsx";

import {
  type Session,
  useSessionsContext,
} from "../../store/sessions-context.tsx";

type BookSessionProps = {
  session: Session;
  onClose: () => void;
};

export default function BookSession({ session, onClose }: BookSessionProps) {
  const modal = useRef<ModalHandle>(null);
  const sessionsCtx = useSessionsContext();

  useEffect(() => {
    if (modal.current) {
      modal.current.open();
    }
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    console.log(data);
    sessionsCtx.bookSession(session);
    onClose();
  }

  return (
    <Modal ref={modal} onClose={onClose}>
      <h2>Book Session</h2>
      <form onSubmit={handleSubmit}>
        <Input label="Your name" id="name" name="name" type="text" />
        <Input label="Your email" id="email" name="email" type="email" />
        <p className="actions">
          <Button type="button" textOnly onClick={onClose}>
            Cancel
          </Button>
          <Button>Book Session</Button>
        </p>
      </form>
    </Modal>
  );
}
