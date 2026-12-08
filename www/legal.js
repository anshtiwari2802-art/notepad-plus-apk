const legSection = `
  <div class="set-sec">LEGAL</div>
  <div class="set-card">
    <div class="set-row" id="openPrivacy">
      <div class="set-left"><div class="set-ic"><i class="ri-shield-check-fill"></i></div>
        <div class="set-txt"><b>Privacy Policy</b><small>How your data is handled</small></div></div>
      <div class="set-right"><i class="ri-arrow-right-s-line"></i></div>
    </div>
    <div class="set-row" id="openTerms">
      <div class="set-left"><div class="set-ic"><i class="ri-file-list-3-fill"></i></div>
        <div class="set-txt"><b>Terms of Service</b><small>Rules for using Notepad Plus</small></div></div>
      <div class="set-right"><i class="ri-arrow-right-s-line"></i></div>
    </div>
  </div>`;

document.querySelector('#settingsModal .set-foot').insertAdjacentHTML('beforebegin', legSection);
document.body.insertAdjacentHTML('beforeend', `
<div id="legalModal" class="leg-modal">
  <div class="leg-top">
    <div class="leg-back" id="closeLegal"><i class="ri-arrow-left-s-line"></i></div>
    <h2 class="leg-title" id="legalTitle">Legal</h2>
  </div>
  <div class="leg-box" id="legalBody"></div>
</div>`);
const PRIVACY_HTML = `
<p><b>Effective Date:</b> December 7, 2026</p>
<p>Ansh Tiwari ("we," "our," or "us") built the <b>Notepad Plus</b> app as a free, offline-first utility application. This Privacy Policy explains how your information is handled when you use Notepad Plus.</p>
<h4>1. Information We Collect</h4>
<p><b>We do not collect, store, or transmit any personal information.</b> Notepad Plus does not require you to create an account, log in, or provide your name, email address, phone number, or location.</p>
<h4>2. Local Data Storage</h4>
<p>All data you create inside Notepad Plus—including your notes, drafts, trash items, and appearance preferences (Theme, Accent Color, and Font Size & Style)—is stored <b>locally on your device</b>.</p>
<ul>
  <li>We do not have access to your notes or files.</li>
  <li>Your data never leaves your device unless you manually choose to share or export it.</li>
  <li>Uninstalling the app or clearing the app's data from your device settings may permanently delete locally stored drafts and preferences.</li>
</ul>
<h4>3. Device Permissions</h4>
<p>Notepad Plus only requests permissions that are strictly necessary for core features:</p>
<ul><li><b>Storage Access:</b> Used solely when you choose to save or export your notes as .txt files into your device's local folders (such as Download or Documents). We do not read, scan, or upload any other files from your device.</li></ul>`;
const PRIVACY_HTML_2 = `
<h4>4. Advertisements, Analytics & Third-Party Services</h4>
<ul>
  <li><b>No Ads:</b> Notepad Plus does not display third-party advertisements.</li>
  <li><b>No Tracking:</b> We do not use third-party analytics, tracking SDKs, or behavioral profiling tools.</li>
  <li><b>No Data Sharing:</b> Since we do not collect any user data, we do not sell, rent, or share any information with third parties.</li>
</ul>
<h4>5. Data Security & Your Control</h4>
<p>You have complete control over your content at all times:</p>
<ul>
  <li>You can edit, move to Trash, recover, or permanently delete any note directly inside the app.</li>
  <li>Because your notes remain on your device, the security of your data depends on your device's built-in security (such as screen lock or encryption).</li>
</ul>
<h4>6. Children's Privacy</h4>
<p>Notepad Plus does not knowingly collect any personally identifiable information from anyone, including children under the age of 13. The app is safe for users of all ages.</p>
<h4>7. Changes to This Privacy Policy</h4>
<p>We may update this Privacy Policy from time to time if new features (such as optional cloud backup) are added in the future. Any updates will be reflected inside the app with a revised "Effective Date."</p>
<h4>8. Contact Us</h4>
<p>If you have any questions or suggestions regarding this Privacy Policy, you can contact us at:<br><b>Developer:</b> Ansh Tiwari<br><b>Email:</b> anshtiwari2802@gmail.com</p>`;
const TERMS_HTML = `
<p><b>Effective Date:</b> December 7, 2026</p>
<p>By downloading, installing, or using <b>Notepad Plus</b> ("the App"), developed by <b>Ansh Tiwari</b> ("we," "our," or "us"), you agree to these Terms of Service. If you do not agree, please do not use the App.</p>
<h4>1. Use of the App</h4>
<p>Notepad Plus is a free, offline-first utility app designed for writing, organizing, and saving personal notes. We grant you a limited, non-exclusive, non-transferable, revocable license to use the App for personal or non-commercial purposes.</p>
<h4>2. User Content & Responsibility</h4>
<ul>
  <li>You retain full ownership of all notes, drafts, and .txt files you create using Notepad Plus.</li>
  <li>Because the App stores data locally on your device, <b>you are solely responsible for backing up your notes</b>.</li>
  <li>Clearing app data, uninstalling the App, losing your device, or deleting files from Trash permanently may result in irreversible data loss. We cannot recover lost local data.</li>
</ul>
<h4>3. Acceptable Use</h4>
<p>You agree not to:</p>
<ul>
  <li>Reverse-engineer, decompile, copy, or redistribute the App's source code, design, or assets without written permission.</li>
  <li>Modify or repackage the App for unauthorized commercial distribution.</li>
  <li>Use the App for any unlawful activity.</li>
</ul>`;
const TERMS_HTML_2 = `
<h4>4. Intellectual Property</h4>
<p>All rights, title, and interest in Notepad Plus—including its name, logo, user interface design, themes, and underlying code—belong exclusively to Ansh Tiwari.</p>
<h4>5. App Updates & Changes</h4>
<p>We may update, improve, or discontinue certain features of the App at any time without prior notice. Continued use of the App after any update means you accept the revised Terms.</p>
<h4>6. Disclaimer of Warranties</h4>
<p>Notepad Plus is provided <b>"AS IS"</b> and <b>"AS AVAILABLE"</b> without warranties of any kind, whether express or implied. While we strive to keep the App stable and reliable, we do not guarantee that it will be error-free or uninterrupted on every device.</p>
<h4>7. Limitation of Liability</h4>
<p>To the maximum extent permitted by law, Ansh Tiwari shall not be liable for any indirect, incidental, or consequential damages—including data loss or device issues—arising from your use or inability to use the App.</p>
<h4>8. Governing Law</h4>
<p>These Terms are governed by and construed in accordance with the laws of <b>India</b>.</p>
<h4>9. Contact Us</h4>
<p>For any questions regarding these Terms of Service, contact:<br><b>Developer:</b> Ansh Tiwari<br><b>Email:</b> anshtiwari2802@gmail.com</p>`;

const legModal = document.getElementById('legalModal');
const legTitle = document.getElementById('legalTitle');
const legBody = document.getElementById('legalBody');

document.getElementById('openPrivacy').onclick = () => {
  legTitle.textContent = 'Privacy Policy';
  legBody.innerHTML = PRIVACY_HTML + PRIVACY_HTML_2;
  legModal.scrollTop = 0; legModal.classList.add('show');
};
document.getElementById('openTerms').onclick = () => {
  legTitle.textContent = 'Terms of Service';
  legBody.innerHTML = TERMS_HTML + TERMS_HTML_2;
  legModal.scrollTop = 0; legModal.classList.add('show');
};
document.getElementById('closeLegal').onclick = () => legModal.classList.remove('show');
