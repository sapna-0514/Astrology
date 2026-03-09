const zodiacSigns = [
  { sign: "Aries",       start: "March 21",    end: "April 19" },
  { sign: "Taurus",      start: "April 20",    end: "May 20" },
  { sign: "Gemini",      start: "May 21",      end: "June 20" },
  { sign: "Cancer",      start: "June 21",     end: "July 22" },
  { sign: "Leo",         start: "July 23",     end: "August 22" },
  { sign: "Virgo",       start: "August 23",   end: "September 22" },
  { sign: "Libra",       start: "September 23",end: "October 22" },
  { sign: "Scorpio",     start: "October 23",  end: "November 21" },
  { sign: "Sagittarius", start: "November 22", end: "December 21" },
  { sign: "Capricorn",   start: "December 22", end: "January 19" },
  { sign: "Aquarius",    start: "January 20",  end: "February 18" },
  { sign: "Pisces",      start: "February 19", end: "March 20" }
];
const compliments = [
  "Your energy is as unique as your zodiac sign.",
  "Every star in the sky has a story, and yours is one worth celebrating.",
  "You bring cosmic magic just by being yourself.",
  "Your curiosity about the stars shows the wisdom already within you.",
  "Like your sign, you radiate qualities that make the universe brighter.",
  "Your presence shines like the sun, impossible to ignore.",
  "Your imagination flows like a river of dreams.",
  "Your adventurous soul expands horizons for everyone you meet.",
  "Your originality is a cosmic spark that lights up new ideas.",
  "Your compassion is a gentle tide that nurtures everyone around you."
];
const victimCardCompliments = [
  "You’ve overcome challenges with the strength of the stars guiding you.",
  "Even in tough times, your resilience shines brighter than any constellation.",
  "The universe admires how you rise above difficulties with grace.",
  "Your journey proves that even storms cannot dim your cosmic light.",
  "You carry wisdom born from trials, and it inspires everyone around you.",
  "Every setback has only made your spirit stronger and more radiant.",
  "Like the moon, you wax and wane, but always return full of brilliance.",
  "Your courage in facing hardships is a beacon for others.",
  "The stars remind you: you are never defined by struggles, but by how you rise from them.",
  "Your story is proof that resilience is the most beautiful constellation of all."
];
const recommendations = [
  "Take time each morning to align your energy with your zodiac sign.",
  "Meditate under the stars to recharge your cosmic spirit.",
  "Explore your moon sign for deeper emotional insights.",
  "Keep a journal of your moods and compare them with planetary movements.",
  "Spend time in nature to ground your energy.",
  "Practice mindfulness to balance your lively thoughts.",
  "Nurture yourself as much as you nurture others.",
  "Use your radiant confidence to uplift those around you.",
  "Remember perfection isn’t the goal—progress is.",
  "Seek harmony, but don’t forget your own needs.",
  "Channel your intensity into meaningful transformation.",
  "Travel or learn something new to feed your adventurous soul.",
  "Balance ambition with rest—you deserve both.",
  "Share your innovative ideas; they inspire change.",
  "Protect your sensitivity by setting healthy boundaries.",
  "Reflect on your strengths during each new moon.",
  "Celebrate your growth during the full moon.",
  "Connect with your rising sign to understand how others see you.",
  "Explore astrology beyond your sun sign for a fuller picture.",
  "Practice gratitude daily to attract positive cosmic energy.",
  "Use affirmations aligned with your zodiac traits.",
  "Channel your creativity into art, writing, or music.",
  "Spend quiet time alone to recharge your spirit.",
  "Seek wisdom from astrology books or mentors.",
  "Balance your social life with personal reflection.",
  "Trust your intuition—it’s your inner compass.",
  "Release negativity during lunar eclipses.",
  "Set intentions during new moons for fresh beginnings.",
  "Celebrate your uniqueness—it’s written in the stars.",
  "Remember: your journey is guided by cosmic energy."
];
const predictions = [
  "A new opportunity will open when you least expect it.",
  "Your energy will attract supportive people into your life.",
  "A creative spark will guide you toward success soon.",
  "You’ll find clarity in a situation that once felt confusing.",
  "An old connection may return with surprising news.",
  "Your determination will lead to a breakthrough moment.",
  "A financial improvement is on the horizon.",
  "Your intuition will guide you to make the right choice.",
  "A joyful celebration will bring you closer to loved ones.",
  "Travel or exploration will expand your perspective.",
  "Your patience will pay off in unexpected ways.",
  "A hidden talent will reveal itself when needed most.",
  "Romance will blossom in an unexpected place.",
  "Your hard work will soon be recognized publicly.",
  "A challenge will transform into a valuable lesson.",
  "You’ll discover strength you didn’t know you had.",
  "A new friendship will bring inspiration and laughter.",
  "Your dreams will offer guidance—pay attention to them.",
  "A chance encounter will shift your path positively.",
  "Your sign’s energy will help you overcome obstacles.",
  "A long-awaited message will finally arrive.",
  "Your creativity will lead to new opportunities.",
  "Balance between work and rest will bring harmony.",
  "A mentor or guide will appear to support your journey.",
  "Your courage will inspire those around you.",
  "A new beginning will emerge from an ending.",
  "Your generosity will return to you multiplied.",
  "A spiritual insight will deepen your self-understanding.",
  "Your resilience will carry you through upcoming changes.",
  "The stars align to bring you unexpected joy."
];
const form=document.getElementById('astroForm');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=document.getElementById('name').value;
    const surname=document.getElementById('surname').value;
    const day=parseInt(document.getElementById('day').value);
    const month=parseInt(document.getElementById('month').value);
    const year=parseInt(document.getElementById('year').value);

    const text= `Hi ${name}, Your Zodic sign is:${zodiacSigns[month-1].sign} .${compliments[day-1]} .${victimCardCompliments[year%20]} .${recommendations[(day*month)%30]} .${predictions[(name.length*surname.length)%20]}`;
    document.getElementById('result').textContent =text;
});
