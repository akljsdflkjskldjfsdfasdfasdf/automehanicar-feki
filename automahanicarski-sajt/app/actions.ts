'use server'

import nodemailer from 'nodemailer'

export type ContactState = {
  success: boolean
  error?: string
} | null

export async function sendContactEmail(
  prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const ime = (formData.get('ime') as string)?.trim()
  const prezime = (formData.get('prezime') as string)?.trim()
  const telefon = (formData.get('telefon') as string)?.trim()
  const poruka = (formData.get('poruka') as string)?.trim()

  if (!ime || !prezime || !telefon || !poruka) {
    return { success: false, error: 'Sva polja su obavezna.' }
  }

  if (!/^\+?[\d\s\-()]{7,20}$/.test(telefon)) {
    return { success: false, error: 'Unesite ispravan broj telefona.' }
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#0f0f0f;color:#f5f5f5;border-radius:12px;overflow:hidden;">
      <div style="background:#f97316;padding:24px 32px;">
        <h1 style="margin:0;font-size:20px;font-weight:800;color:#fff;">Nova poruka sa sajta</h1>
        <p style="margin:4px 0 0;font-size:13px;color:rgba(255,255,255,0.8);">AutoServis NS — Kontakt forma</p>
      </div>
      <div style="padding:32px;">
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;color:#888;font-size:13px;width:140px;vertical-align:top;">Ime i prezime</td>
            <td style="padding:10px 0;font-size:14px;font-weight:600;color:#f5f5f5;">${ime} ${prezime}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;color:#888;font-size:13px;vertical-align:top;">Broj telefona</td>
            <td style="padding:10px 0;font-size:14px;font-weight:600;color:#f97316;">${telefon}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;color:#888;font-size:13px;vertical-align:top;">Poruka</td>
            <td style="padding:10px 0;font-size:14px;color:#d4d4d4;line-height:1.6;">${poruka.replace(/\n/g, '<br>')}</td>
          </tr>
        </table>
      </div>
      <div style="padding:16px 32px;background:#141414;border-top:1px solid #222;font-size:12px;color:#555;">
        Poslato automatski sa autoservisns.rs
      </div>
    </div>
  `

  try {
    await transporter.sendMail({
      from: `"AutoServis NS" <${process.env.SMTP_USER}>`,
      to: process.env.MECHANIC_EMAIL,
      subject: `Nova poruka od ${ime} ${prezime} — ${telefon}`,
      html,
    })

    return { success: true }
  } catch (err) {
    console.error('Email send error:', err)
    return {
      success: false,
      error: 'Greška pri slanju poruke. Pokušajte ponovo ili nas pozovite direktno.',
    }
  }
}
