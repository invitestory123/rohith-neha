/**
 * wedding-data.js — Customer-facing editable data layer for kerala-sands
 * Edit this file to update couple names, bios, wedding dates, times, venue details, and images.
 */

window.WEDDING_DATA = {
  couple: {
    groom: {
      name: "Rohith",
      fullName: "Rohith",
      line: "Son of Mr. Rajesh & Mrs. Rajani",
      note: "Chozhiyattil House, Edayur (Po), Valanchery",
      photo: "",
    },
    bride: {
      name: "Neha",
      fullName: "Neha",
      line: "Daughter of Mr. Unni Krishnan & Mrs. Sheena",
      note: "",
      photo: "",
    },
  },

  wedding: {
    dateISO: "2027-01-10T11:00:00+05:30",
    endISO: "2027-01-10T21:00:00+05:30",
    dateDay: "10",
    dateMonthYear: "January 2027",
    saveTheDateLabel: "Reserve this day for us",
    dateLabel: "Sunday, 10 January 2027",
    dateShort: "10 · 01 · 2027",
    timeLabel: "Marriage 11:00 – 11:30 AM · Reception 5:00 – 9:00 PM",
    muhurthamLabel: "Muhoortham · 11:00 – 11:30 AM",
    footerDateLocation: "10 · 01 · 2027 · Pandallur & Valanchery",
  },

  events: [
    {
      id: "marriage",
      title: "Marriage",
      timeLabel: "11:00 AM – 11:30 AM · Muhoortham",
      startISO: "2027-01-10T11:00:00+05:30",
      endISO: "2027-01-10T11:30:00+05:30",
      venueName: "Family Lounge",
      venueAddress: "Pandallur",
      mapsUrl: "https://maps.app.goo.gl/AX8TL91VgRMbFs2y6?g_st=ic",
    },
    {
      id: "reception",
      title: "Reception",
      timeLabel: "5:00 PM – 9:00 PM",
      startISO: "2027-01-10T17:00:00+05:30",
      endISO: "2027-01-10T21:00:00+05:30",
      venueName: "Veepees Auditorium",
      venueAddress: "Pookkattiri, Valanchery",
      mapsUrl: "https://maps.app.goo.gl/j5s9uvEVf3pjLJJC6?g_st=ic",
    },
  ],

  venue: {
    name: "Family Lounge, Pandallur",
    address: "Marriage: Family Lounge, Pandallur · Reception: Veepees Auditorium, Pookkattiri, Valanchery",
    locationShort: "Pandallur · Valanchery",
    mapsUrl: "https://maps.app.goo.gl/AX8TL91VgRMbFs2y6?g_st=ic",
  },

  images: {
    coupleHero: "./editable/assets/couple-hero.png",
    mapPreview: "./editable/assets/map-preview.jpg",
  },

  album: [
    "./editable/assets/album-1.jpg",
    "./editable/assets/album-2.jpg",
    "./editable/assets/album-3.jpg",
    "./editable/assets/album-4.jpg",
  ],

  audio: {
    bgm: "./editable/assets/bgm.mp3",
    title: "Imaye Theme 1 (No One Has Two Hearts) — Shabir Sulthan",
    loop: true,
    volume: 0.7,
  },
};
