import { useRef, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { DateTime } from "luxon";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Homepage_form = () => {
  const form = useRef<HTMLFormElement>(null);

  const [inputs, setInputs] = useState({
    guests: "",
    hotels: "",
    check_in_date: "",
    check_out_date: "",
    name: "",
    email: "",
    contact: "",
  });

  const [showCheckInCalendar, setShowCheckInCalendar] = useState(false);
  const [showCheckOutCalendar, setShowCheckOutCalendar] = useState(false);

  const guests = ["0-5", "6-10", "10-15", "16-20"];
  // const hotels = [
  //   "Aerovilla By JMD Group",
  //   "Palm View By JMD Group",
  //   "Hotel Good Luck By JMD Group",
  // ];

  const handleDateChange = (date: Date, inputName: string) => {
    const localDate = DateTime.fromJSDate(date, { zone: "local" });
    const formattedDate = localDate.toISODate();
    setInputs((prev) => ({ ...prev, [inputName]: formattedDate }));
  };

  // const allFieldsFilled =
  //   inputs.guests && inputs.check_in_date && inputs.check_out_date;

  const sendMail = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs
      .send("service_ky0lmmd", "template_0bzhmvo", inputs, "WaM1-ZgewSvsHg16m")
      .then((response) => {
        toast.success("Email sent successfully!", {
          position: "top-left",
          autoClose: 2000,
          style: { marginTop: "100px" },
        });
        console.log(response,'response');
        
        setInputs({
          guests: "",
          hotels: "",
          check_in_date: "",
          check_out_date: "",
          name: "",
          email: "",
          contact: "",
        });

        if (form.current) form.current.reset();
      })
      .catch((error) => {
        toast.error("Failed to send booking request.", {
          position: "top-left",
          autoClose: 2000,
          style: { marginTop: "100px" },
        });
        console.error("Error sending email:", error);
      });
  };

  return (
    <>
      <ToastContainer />
      <section className="flex justify-center items-center py-10 px-4 bg-gray-100">
        <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Contact Us
          </h2>

          <form ref={form} onSubmit={sendMail} className="flex flex-col gap-6">
            {/* Guests */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-700 font-medium" htmlFor="guests">
                Guests <span className="text-red-500">*</span>
              </label>
              <select
                id="guests"
                name="guests"
                onChange={(e) => setInputs({ ...inputs, guests: e.target.value })}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="">Select Guest</option>
                {guests.map((guest, index) => (
                  <option key={index} value={guest}>
                    {guest}
                  </option>
                ))}
              </select>
            </div>

            {/* Hotels */}
            {/* <div className="flex flex-col gap-2">
              <label className="text-gray-700 font-medium" htmlFor="hotels">
                Hotels <span className="text-red-500">*</span>
              </label>
              <select
                id="hotels"
                name="hotels"
                onChange={(e) => setInputs({ ...inputs, hotels: e.target.value })}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="">Select a Hotel</option>
                {hotels.map((hotel, index) => (
                  <option key={index} value={hotel}>
                    {hotel}
                  </option>
                ))}
              </select>
            </div> */}

            {/* Check-In */}
            <div className="flex flex-col gap-2 relative">
              <label className="text-gray-700 font-medium" htmlFor="check_in_date">
                Check-In Date <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                readOnly
                value={inputs.check_in_date}
                placeholder="Select Date"
                className="w-full px-4 py-2 border rounded-md cursor-pointer focus:ring-2 focus:ring-blue-400"
                onClick={() => {
                  setShowCheckInCalendar(!showCheckInCalendar);
                  setShowCheckOutCalendar(false);
                }}
                required
              />
              {showCheckInCalendar && (
                <div className="absolute top-[110%] left-0 bg-white p-2 rounded-lg shadow-lg z-50">
                  <Calendar
                    onChange={(date) => {
                      handleDateChange(date as Date, "check_in_date");
                      setShowCheckInCalendar(false);
                    }}
                  />
                </div>
              )}
            </div>

            {/* Check-Out */}
            <div className="flex flex-col gap-2 relative">
              <label className="text-gray-700 font-medium" htmlFor="check_out_date">
                Check-Out Date <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                readOnly
                value={inputs.check_out_date}
                placeholder="Select Date"
                className="w-full px-4 py-2 border rounded-md cursor-pointer focus:ring-2 focus:ring-blue-400"
                onClick={() => {
                  setShowCheckOutCalendar(!showCheckOutCalendar);
                  setShowCheckInCalendar(false);
                }}
                required
              />
              {showCheckOutCalendar && (
                <div className="absolute top-[110%] left-0 bg-white p-2 rounded-lg shadow-lg z-50">
                  <Calendar
                    onChange={(date) => {
                      handleDateChange(date as Date, "check_out_date");
                      setShowCheckOutCalendar(false);
                    }}
                  />
                </div>
              )}
            </div>

            {/* Extra Fields */}
            {/* {allFieldsFilled && (
              <> */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-700 font-medium" htmlFor="name">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={inputs.name}
                    placeholder="Enter Full Name"
                    onChange={(e) => setInputs({ ...inputs, name: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-gray-700 font-medium" htmlFor="email">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter Email Address"
                    value={inputs.email}
                    onChange={(e) => setInputs({ ...inputs, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-gray-700 font-medium" htmlFor="contact">
                    Contact Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    placeholder="Enter Mobile Number"
                    value={inputs.contact}
                    onChange={(e) => setInputs({ ...inputs, contact: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 transition text-white font-semibold rounded-md"
                >
                  Submit
                </button>
              {/* </>
            )} */}
          </form>
        </div>
      </section>
    </>
  );
};

export default Homepage_form;
