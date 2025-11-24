
// --------- CONFIG (replace with your EmailJS keys if you want real sending) ----------
const EMAILJS_PUBLIC_KEY   = 'PC_fKASnnpI4NQq-B'; // optional
const EMAILJS_SERVICE_ID   = 'service_6dqibj5';
const EMAILJS_TEMPLATE_ID  = 'template_8s0c1md';
// ----------------------------------------------------------------------------------

// Initialize EmailJS
if (window.emailjs && EMAILJS_PUBLIC_KEY) {
  try {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    console.log('EmailJS initialized');
  } catch(e) {
    console.warn('EmailJS init error', e);
  }
}

// ---------- DOM ELEMENTS ----------
const welcomeScreen = document.getElementById('welcomeScreen');
const bookingArea = document.getElementById('bookingArea');
const welcomeBtn = document.getElementById('welcomeBtn');
const backToWelcome = document.getElementById('backToWelcome');

const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');

const next1 = document.getElementById('next1');
const back1 = document.getElementById('back1');
const toReview = document.getElementById('toReview');
const editBtn = document.getElementById('editBtn');
const confirmBtn = document.getElementById('confirmBtn');

const quickWhats = document.getElementById('quickWhats');

const resultModal = document.getElementById('resultModal');
const resultTitle = document.getElementById('resultTitle');
const resultMessage = document.getElementById('resultMessage');
const countdownEl = document.getElementById('countdown');
const manualBackBtn = document.getElementById('manualBack');

const sendingEl = document.getElementById('sending');

const welcomeVideo = document.getElementById('welcomeVideo');
const slideshow = document.getElementById('slideshow');
const slides = Array.from(document.querySelectorAll('#slideshow .slide'));

// Step 2 buttons
const openMapBtn = document.getElementById('openMap');
const showInstructionsBtn = document.getElementById('showInstructions');
const instructionsDiv = document.getElementById('instructions');

// ---------- SLIDESHOW ----------
let slideIndex = 0;
if(slides.length > 0){
  slides.forEach((s,i) => s.classList.toggle('active', i===0));
  setInterval(()=>{
    slides[slideIndex].classList.remove('active');
    slideIndex = (slideIndex+1)%slides.length;
    slides[slideIndex].classList.add('active');
  },10000);
}

// ---------- LIVE DATE/TIME ----------
const liveDateTime = document.getElementById('liveDateTime');
function tick(){
  if(liveDateTime) liveDateTime.textContent = new Date().toLocaleString();
}
tick();
setInterval(tick,1000);

// ---------- SHOW/HIDE WELCOME & BOOKING ----------
function showWelcome(){
  welcomeScreen.style.display = 'flex';
  bookingArea.classList.remove('active');
  bookingArea.style.display = 'none';
  if(welcomeVideo) welcomeVideo.style.display = 'block';
  if(slideshow) slideshow.style.display = 'none';
}

function showBooking(){
  welcomeScreen.style.display = 'none';
  bookingArea.style.display = 'block';
  bookingArea.classList.add('active');
  if(welcomeVideo) welcomeVideo.style.display = 'none';
  if(slideshow) slideshow.style.display = 'block';
}

// ---------- STEP NAVIGATION ----------
function activateStep(n){
  step1.classList.remove('active');
  step2.classList.remove('active');
  step3.classList.remove('active');
  if(n===1) step1.classList.add('active');
  if(n===2) step2.classList.add('active');
  if(n===3) step3.classList.add('active');
}

// ---------- EVENT LISTENERS ----------
// Welcome -> Booking
welcomeBtn.addEventListener('click', ()=>{
  showBooking();
  activateStep(1);
  window.scrollTo({top:0,behavior:'smooth'});
});

// Back to Welcome
backToWelcome.addEventListener('click', ()=> showWelcome());

// Step1 -> Step2
next1.addEventListener('click', ()=>{
  const name = document.getElementById('user_name').value.trim();
  const phone = document.getElementById('user_phone').value.trim();
  const type = document.getElementById('maintenance_type').value;
  if(!name || !phone || !type){
    alert('Please fill Full Name, Phone and Service Needed.');
    return;
  }
  activateStep(2);
  window.scrollTo({top:0,behavior:'smooth'});
});

// Step2 Back -> Step1
back1.addEventListener('click', ()=>{
  activateStep(1);
  window.scrollTo({top:0,behavior:'smooth'});
});

// Step2 -> Review
toReview.addEventListener('click', ()=>{
  const email = document.getElementById('user_email').value.trim();
  const priority = document.getElementById('audience_level').value;
  const landmark = document.getElementById('address_landmark').value.trim();
  // Only landmark/address is required
  if(!landmark){
    alert('Please enter Address / Landmark.');
    return;
  }
  const data = {
    user_name: document.getElementById('user_name').value.trim(),
    user_phone: document.getElementById('user_phone').value.trim(),
    maintenance_type: document.getElementById('maintenance_type').value,
    user_email: email,
    audience_level: priority,
    address_landmark: landmark,
    contact_address: document.getElementById('contact_address').value.trim(),
    preferred_datetime: document.getElementById('preferred_datetime').value || '',
    message: document.getElementById('message').value.trim() || ''
  };
  sessionStorage.setItem('booking_data', JSON.stringify(data));
  renderReview(data);
  activateStep(3);
  window.scrollTo({top:0,behavior:'smooth'});
});

// Render review box
function renderReview(data){
  const reviewBox = document.getElementById('reviewBox');
  reviewBox.innerHTML = `
    <div><strong>Name:</strong> ${escapeHtml(data.user_name)}</div>
    <div><strong>Phone:</strong> ${escapeHtml(data.user_phone)}</div>
    <div><strong>Service:</strong> ${escapeHtml(data.maintenance_type)}</div>
    <div><strong>Email:</strong> ${escapeHtml(data.user_email||'N/A')}</div>
    <div><strong>Priority:</strong> ${escapeHtml(data.audience_level||'N/A')}</div>
    <div><strong>Address / Landmark:</strong> ${escapeHtml(data.address_landmark)}</div>
    <div><strong>Google Shared Address:</strong> ${escapeHtml(data.contact_address||'N/A')}</div>
    <div><strong>Preferred Date & Time:</strong> ${escapeHtml(data.preferred_datetime||'Not specified')}</div>
    <div><strong>Description:</strong> ${escapeHtml(data.message||'No description provided')}</div>
  `;
}

// Edit button
editBtn.addEventListener('click', ()=>{
  activateStep(2);
  const raw = sessionStorage.getItem('booking_data');
  if(raw){
    const d = JSON.parse(raw);
    document.getElementById('user_email').value = d.user_email || '';
    document.getElementById('audience_level').value = d.audience_level || '';
    document.getElementById('address_landmark').value = d.address_landmark || '';
    document.getElementById('contact_address').value = d.contact_address || '';
    document.getElementById('preferred_datetime').value = d.preferred_datetime || '';
    document.getElementById('message').value = d.message || '';
  }
  window.scrollTo({top:0,behavior:'smooth'});
});

// Quick WhatsApp
['user_name','user_phone','maintenance_type'].forEach(id=>{
  const el = document.getElementById(id);
  if(!el) return;
  el.addEventListener('input', ()=>{
    const name = document.getElementById('user_name').value.trim() || '[name]';
    const phone = document.getElementById('user_phone').value.trim() || '[phone]';
    const type = document.getElementById('maintenance_type').value || 'service';
    quickWhats.href = 'https://api.whatsapp.com/send?phone=233508842443&text=' + encodeURIComponent(`Hello BarbieBelle's Luxe, my name is ${name} (${phone}). I need ${type}.`);
  });
});

 

// Confirm button
confirmBtn.addEventListener('click', async () => {
  const raw = sessionStorage.getItem('booking_data');
  if (!raw) {
    alert('No booking found.');
    return;
  }

  const data = JSON.parse(raw);

  // Split date/time
  let preferred_date = '';
  let preferred_time = '';
  if (data.preferred_datetime) {
    const dt = data.preferred_datetime.split('T');
    preferred_date = dt[0];
    preferred_time = dt[1] || '';
  }

  // Map your form fields to EmailJS template variables
  const params = {
    user_name: data.user_name,
    user_phone: data.user_phone,
    user_email: data.user_email || 'N/A',
    service_needed: data.maintenance_type,
    priority: data.audience_level || 'Normal',
    user_address: data.address_landmark,
    shared_address: data.contact_address || 'N/A',
    preferred_date,
    preferred_time,
    more_info: data.message || 'No additional info'
  };

  sendingEl.style.display = 'inline-block';

  try {
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      params
    );

    console.log("SUCCESS!", response.status, response.text);
    sendingEl.style.display = 'none';
    showResult(true, "Thanks for booking with BarbieBelle's Luxe. We will contact you soon.");
    sessionStorage.removeItem('booking_data');

  } catch (error) {
    console.error('FAILED sending email', error);
    sendingEl.style.display = 'none';
    showResult(false, "Failed to send. Please try again.");
  }
});



// Result modal
let countdownTimer = null;
function showResult(success, message){
  slides.forEach(img => img.style.filter = 'blur(6px)');
  resultTitle.textContent = success ? '✅ Request Sent' : '❌ Submission Failed';
  resultMessage.textContent = message;
  resultModal.classList.add('active');

  let seconds = 10;
  countdownEl.textContent = seconds;
  countdownTimer = setInterval(()=>{
    seconds--;
    countdownEl.textContent = seconds;
    if(seconds <= 0){
      clearInterval(countdownTimer);
      resetToStart();
    }
  },1000);
}

// Manual back
manualBackBtn.addEventListener('click', ()=>{
  if(countdownTimer) clearInterval(countdownTimer);
  resetToStart();
});

// Reset to start
function resetToStart(){
  resultModal.classList.remove('active');
  slides.forEach(img => img.style.filter = 'none');
  showWelcome();
  activateStep(1);
  ['user_name','user_phone','maintenance_type','user_email','audience_level','address_landmark','contact_address','preferred_datetime','message'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.value = '';
  });
  window.scrollTo({top:0,behavior:'smooth'});
}

// Escape HTML
function escapeHtml(s){
  if(!s) return '';
  return String(s)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;');
}

// ---------- Google Map / Instructions ----------
openMapBtn.addEventListener('click', ()=>{
  const url = 'https://www.google.com/maps';
  window.open(url,'_blank');
});

showInstructionsBtn.addEventListener('click', ()=>{
  if(instructionsDiv.style.display==='block'){
    instructionsDiv.style.display='none';
    showInstructionsBtn.textContent = 'Show Instructions';
  } else {
    instructionsDiv.style.display='block';
    showInstructionsBtn.textContent = 'Hide Instructions';
  }
});

// ---------- INITIAL STATE ----------
document.addEventListener('DOMContentLoaded', ()=>{
  showWelcome();
  quickWhats.href = 'https://api.whatsapp.com/send?phone=233508842443&text=' + encodeURIComponent('Hello BarbieBelle\'s Luxe, I need assistance.');
});
