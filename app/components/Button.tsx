"use client";

export default function Button() {
  return (
    <div className="mt-5">
      <button
        className="py-2 px-5 bg-slate-700 rounded"
        onClick={() => console.log("I have clicked here")}
      >
        Click here
      </button>
    </div>
  );
}
