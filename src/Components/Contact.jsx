import React from 'react'
import { useState } from 'react';


function Contact() {
    const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  return (
    <section id="contact">
        <div className="container mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="text-center ">
            <span className="text-[#20b2a6] text-xl font-bold ">
                Get In Touch
            </span>
            {/* <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 ">
                Let's build{" "}
                <span className="font-serif italic font-normal text-white">
                something great.
                </span>
            </h2> */}
            <p className="text-neutral-300">
                Have a project in mind? I'd love to hear about it. Send me a message
                and let's discuss how we can work together.
            </p>
            </div>
        </div>
      <div className='max-w-5xl mx-auto p-5'>
        <form className="space-y-2">
            <div>
                <label htmlFor="name">Name</label>
                <input type="text" id="name"
                    value={formData.name}  
                    placeholder='Your name'
                    onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className='w-full px-4 py-3 rounded-xl border outline-none'
                />
            </div>
            <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email"
                    value={formData.email}
                    placeholder='your@gmail.com'
                    onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }  
                className='w-full px-4 py-3 rounded-xl border outline-none'
  
                />
            </div>
            <div>
                <label htmlFor="message">Message</label>
                <textarea type="text" id="message"
                    value={formData.message}
                    placeholder='Your message'
                    onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className='w-full px-4 py-3 rounded-xl border outline-none resize-none'

                />
            </div>
            <button className='w-full bg-[#20b2a6] rounded-2xl p-2'>
                Send Message
            </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
