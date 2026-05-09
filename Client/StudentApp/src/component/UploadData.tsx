import React from "react";

const UploadData:React.FC= () => {
  return (
    <section className="w-full max-w-7xl m-auto mt-5">
      <div className=" w-8/12 m-auto p-5  ">
        <div className="w-8/12 m-auto border-black border-2 p-8">
        <h1 className="text-gray-400 text-3xl text-center p-3">
          Fill the form
        </h1>
          <form action="" className="flex flex-col gap-5">
            <input
              required
              type="number"
              placeholder="Student Id"
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
            />
            <input
              required
              type="text"
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
              placeholder="Enter your Name"
            />
            <input
              required
              type="email"
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
              placeholder="Enter your mail"
            />
            <input
              required
              type="tel"
              placeholder="Enter PhoneNo"
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
            />
            <input
              required
              type="text"
              placeholder="Enter Department"
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
            />
            <input
              required
              type="text"
              placeholder="Enter course"
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
            />
            <input
              required
              type="number"
              placeholder="Enter current year Year"
              min={1}
              max={3}
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
            />
            <input
              required
              type="text"
              placeholder="Enter Hobbies cricket,football (optional)"
              className="border-2 border-r-2 outline-none text-base text-gray-500 p-1.5"
            />
            <button
              className="bg-green-600 text-white block m-auto text-center text-lg outline-0 border-0 transition-all py-2 px-5 font-bold rounded-b-sm hover:bg-green-400"
              type="submit"
            >
              Submit Form
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default UploadData;
