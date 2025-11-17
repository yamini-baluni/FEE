// Medora Hospital Management System - Navigation Helper
// This file provides centralized navigation functions for all pages

class MedoraNav {
    // Define all page routes
    static routes = {
        dashboard: 'dashboard.html',
        adminDashboard: 'admin-dashboard.html',
        patientDashboard: 'patient-dashboard.html',
        doctorDashboard: 'doctor-dashboard.html',
        appointments: 'appointments.html',
        medicalRecords: 'medical-records.html',
        prescriptions: 'prescriptions.html',
        billing: 'billing.html',
        reports: 'reports.html',
        systemSettings: 'system-settings.html',
        addPatient: 'add-patient.html',
        backup: 'backup.html'
    };

    // Navigation functions
    static go(page) {
        if (this.routes[page]) {
            window.location.href = this.routes[page];
        } else {
            console.warn(`Page "${page}" not found in routes`);
        }
    }

    static goToDashboard() {
        this.go('dashboard');
    }

    static goToAdminDashboard() {
        this.go('adminDashboard');
    }

    static goToPatientDashboard() {
        this.go('patientDashboard');
    }

    static goToDoctorDashboard() {
        this.go('doctorDashboard');
    }

    static goToAppointments() {
        this.go('appointments');
    }

    static goToMedicalRecords() {
        this.go('medicalRecords');
    }

    static goToPrescriptions() {
        this.go('prescriptions');
    }

    static goToBilling() {
        this.go('billing');
    }

    static goToReports() {
        this.go('reports');
    }

    static goToSystemSettings() {
        this.go('systemSettings');
    }

    static goToAddPatient() {
        this.go('addPatient');
    }

    static goToBackup() {
        this.go('backup');
    }

    // Create navigation links
    static createNavLinks() {
        return {
            dashboard: `<a href="${this.routes.dashboard}" class="nav-link">Dashboard</a>`,
            appointments: `<a href="${this.routes.appointments}" class="nav-link">Appointments</a>`,
            medicalRecords: `<a href="${this.routes.medicalRecords}" class="nav-link">Medical Records</a>`,
            prescriptions: `<a href="${this.routes.prescriptions}" class="nav-link">Prescriptions</a>`,
            billing: `<a href="${this.routes.billing}" class="nav-link">Billing</a>`,
            reports: `<a href="${this.routes.reports}" class="nav-link">Reports</a>`,
            systemSettings: `<a href="${this.routes.systemSettings}" class="nav-link">Settings</a>`,
            addPatient: `<a href="${this.routes.addPatient}" class="nav-link">Add Patient</a>`,
            backup: `<a href="${this.routes.backup}" class="nav-link">Backup</a>`
        };
    }

    // Update all navigation links on page load
    static updateNavLinks() {
        const links = document.querySelectorAll('a[data-nav]');
        links.forEach(link => {
            const page = link.getAttribute('data-nav');
            if (this.routes[page]) {
                link.href = this.routes[page];
            }
        });
    }
}

// Shortcut functions for use in onclick handlers
function goToDashboard() { MedoraNav.goToDashboard(); }
function goToAdminDashboard() { MedoraNav.goToAdminDashboard(); }
function goToPatientDashboard() { MedoraNav.goToPatientDashboard(); }
function goToDoctorDashboard() { MedoraNav.goToDoctorDashboard(); }
function goToAppointments() { MedoraNav.goToAppointments(); }
function goToMedicalRecords() { MedoraNav.goToMedicalRecords(); }
function goToPrescriptions() { MedoraNav.goToPrescriptions(); }
function goToBilling() { MedoraNav.goToBilling(); }
function goToReports() { MedoraNav.goToReports(); }
function goToSystemSettings() { MedoraNav.goToSystemSettings(); }
function goToAddPatient() { MedoraNav.goToAddPatient(); }
function goToBackup() { MedoraNav.goToBackup(); }

// Initialize navigation on page load
document.addEventListener('DOMContentLoaded', function() {
    MedoraNav.updateNavLinks();
});
