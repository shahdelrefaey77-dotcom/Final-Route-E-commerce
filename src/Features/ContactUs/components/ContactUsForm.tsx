"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema, ContactFormValues } from "../schemas/contact.schema"; // عدلي المسار حسب مكان الملف
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCircleQuestion, faHeadset, faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";

export default function ContactUsForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema),
  });

const onSubmit = (data: ContactFormValues) => {
  setSuccess(false);
  setLoading(true);

  // simulate API call
  setTimeout(() => {
    setLoading(false);
    setSuccess(true);
    reset(); // يرجع الفورم فاضي

    // اخفاء رسالة النجاح بعد 10 ثواني
    setTimeout(() => {
      setSuccess(false);
    }, 7000); // 10000ms = 10 seconds
  }, 1200);
};

  return (
    <section>
    <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm">

   <div className="flex items-center gap-3 mb-6">
    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
    <FontAwesomeIcon icon={faHeadset}  className=" text-primary-600 text-lg"/>
    </div>
    <div>
    <h2 className="text-xl font-bold text-gray-900">Send us a Message</h2>
    <p className="text-gray-500 text-sm">Fill out the form and we'll get back to you</p></div></div>
      
          {success && (

             <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-100 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
                </div>
                <div>
                <p className="font-medium text-green-800">Message sent successfully!</p>
                <p className="text-green-600 text-sm">We'll get back to you as soon as possible.</p>
                </div>
                </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                {...register("name")}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
                />
              {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                {...register("email")}
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
                />
              {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subject
            </label>
            <select
              {...register("subject")}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white"
              >
              <option value="">Select a subject</option>
              <option value="general">General Inquiry</option>
              <option value="order">Order Support</option>
              <option value="shipping">Shipping Question</option>
              <option value="returns">Returns & Refunds</option>
              <option value="product">Product Information</option>
              <option value="feedback">Feedback & Suggestions</option>
              <option value="other">Other</option>
            </select>
            {errors.subject && (
                <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              rows={5}
              {...register("message")}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 resize-none"
              />
            {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
            )}
          </div>

         <button
  type="submit"
  disabled={loading}
  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-sm shadow-primary-600/20"
>
  {loading ? (
    <>
      <FontAwesomeIcon icon={faSpinner} spin className="text-white" />
      Sending...
    </>
  ) : (
    <>
      <FontAwesomeIcon icon={faPaperPlane} />
      Send Message
    </>
  )}
</button>
        </form>
     
                </div>

    <div className="mt-6 bg-primary-50 rounded-2xl p-6 border border-primary-100">
    <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
    <FontAwesomeIcon icon={faCircleQuestion}  className=" text-primary-600 text-xl"/>
    </div>
    <div>
    <h3 className="font-semibold text-gray-900 mb-1">Looking for quick answers?</h3>
    <p className="text-gray-600 text-sm mb-3">Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.</p>
    <a className="text-primary-600 font-medium text-sm hover:underline inline-flex items-center gap-1" href="/help">Visit Help Center →</a>
    </div>
    </div>
    </div>
              </section>
  );
}