"use client";

import { createUser } from "../utils/actions";

import { useFormStatus, useFormState } from "react-dom";

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-blue-500 hover:bgt-bloue-700 text-white font-bold py-2 px-4 rounded capitalize"
    >
      {pending ? "submitting..." : "submit"}
    </button>
  );
};

const Form = () => {
  const [message, formAction] = useFormState(createUser, null);
  return (
    <form
      action={formAction}
      className="max-w-lg flex flex-col gap-y-4 shadow rounded p-8"
    >
      {message && <p>{message}</p>}
      <h2 className="capitalize mb-4 text-2xl">create user</h2>
      <input
        type="text"
        defaultValue="peter"
        name="firstName"
        className="border shadow rounded py-2 px-3 text-gray-700"
        required
      />
      <input
        type="text"
        defaultValue="smith"
        name="lastName"
        className="border shadow rounded py-2 px-3 text-gray-700"
        required
      />

      <SubmitButton />
    </form>
  );
};

export default Form;
