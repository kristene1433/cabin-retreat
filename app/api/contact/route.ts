import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { name, phone, email, message } = await request.json()

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      // For demo purposes, just return success without sending email
      console.log('Email not configured. Contact form submission:', { name, email, phone, message })
      return NextResponse.json({ success: true })
    }

    // Create transporter (you'll need to configure this with your email service)
    const transporter = nodemailer.createTransport({
      service: 'gmail', // or your preferred email service
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: `New Inquiry from ${name} - Cabin Retreat`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8B4513;">New Contact Form Submission</h2>
          <div style="background: #f8f5f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 4px; margin-top: 10px;">
              ${message}
            </p>
          </div>
          <p style="color: #666; font-size: 14px;">
            This message was sent from the Cabin Retreat website contact form.
          </p>
        </div>
      `,
    }

    // Send email
    await transporter.sendMail(mailOptions)

    // Also send auto-reply to customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting Cabin Retreat',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8B4513;">Thank you for your inquiry!</h2>
          <p>Dear ${name},</p>
          <p>Thank you for reaching out to Cabin Retreat. We've received your message and will get back to you within 24 hours.</p>
          <p>In the meantime, feel free to explore our properties and learn more about what makes our mountain retreats special.</p>
          <div style="background: #f8f5f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #8B4513; margin-top: 0;">Your Message:</h3>
            <p style="background: white; padding: 15px; border-radius: 4px;">
              ${message}
            </p>
          </div>
          <p>Best regards,<br>Alex and Jordan<br><strong>Cabin Retreat Mountain Homes</strong></p>
        </div>
      `,
    }

    await transporter.sendMail(customerMailOptions)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
