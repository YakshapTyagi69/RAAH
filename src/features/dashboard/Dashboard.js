export class Dashboard {
  init() {
    const startButton = document.getElementById('startConsultation');
    const appointmentForm = document.getElementById('appointmentForm');
    const appointmentMessage = document.getElementById('appointmentMessage');
    const medicineButton = document.getElementById('medicineHistoryBtn');
    const reportButton = document.getElementById('downloadReportBtn');
    const consultNowButton = document.getElementById('consultNowBtn');
    const detailPanel = document.getElementById('detailPanel');

    startButton?.addEventListener('click', () => {
      appointmentForm?.scrollIntoView({ behavior: 'smooth' });
      appointmentMessage.textContent = 'A doctor is ready to join your consultation.';
    });

    appointmentForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      const doctor = document.getElementById('doctorName').value || 'Dr. Meera Sharma';
      const time = document.getElementById('appointmentTime').value || 'Tomorrow 10:00 AM';
      appointmentMessage.textContent = `Follow-up booked with ${doctor} at ${time}.`;
    });

    medicineButton?.addEventListener('click', () => {
      detailPanel.hidden = false;
      detailPanel.innerHTML = `
        <h4>Medicine History</h4>
        <ul>
          <li>Paracetamol • 2 tablets • Morning</li>
          <li>Vitamin C • 1 tablet • Evening</li>
          <li>Hydration reminder • 2L water • Daily</li>
        </ul>
      `;
    });

    reportButton?.addEventListener('click', () => {
      const reportText = 'RAAH Health Report\nPatient: Ram\nMedication adherence: 98%\nNext checkup: Tomorrow 2:30 PM';
      const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'raah-report.txt';
      link.click();
      URL.revokeObjectURL(url);
      detailPanel.hidden = false;
      detailPanel.innerHTML = '<h4>Report ready</h4><p>Your report has been downloaded.</p>';
    });

    consultNowButton?.addEventListener('click', () => {
      document.getElementById('chatToggle')?.click();
      detailPanel.hidden = false;
      detailPanel.innerHTML = '<h4>Doctor Ji ready</h4><p>Ask about your symptoms or book an appointment.</p>';
    });
  }
}
