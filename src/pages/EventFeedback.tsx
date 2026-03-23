import { useRef } from "react";

function EventFeedback() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const feedbackRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = {
      name: nameRef.current?.value,
      email: emailRef.current?.value,
      feedback: feedbackRef.current?.value,
    };
    console.log("Form Data:", data);
    alert("Check the console for submitted data.");

    e.currentTarget.reset();
  };

  return (
    <center>
    <form 
      onSubmit={handleSubmit} 
      style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "500px" }}
    >
        <h1>Event Feedback</h1>
      <input type="text" ref={nameRef} placeholder="Enter Student Name" />
      <input type="text" ref={emailRef} placeholder="Enter Email" />
      <textarea ref={feedbackRef} placeholder="Enter feedback" rows={5} style={{resize:"vertical"}}/>
      
      <button type="submit">Submit</button>
    </form>
    </center>
  );
}

export default EventFeedback;