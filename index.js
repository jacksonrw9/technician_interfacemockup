<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CalibTech Pro - Technician Dashboard</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: #333;
        }
        
        .app-container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            min-height: 100vh;
            box-shadow: 0 0 30px rgba(0,0,0,0.1);
        }
        
        /* Header */
        .header {
            background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
            color: white;
            padding: 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 100;
        }
        
        .logo {
            font-size: 1.5rem;
            font-weight: bold;
        }
        
        .user-info {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .connection-status {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.9rem;
        }
        
        .status-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #27ae60;
        }
        
        /* Notification Bell */
        .notification-bell {
            position: relative;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 50%;
            transition: all 0.3s ease;
            background: rgba(255, 255, 255, 0.1);
        }
        
        .notification-bell:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        
        .bell-icon {
            font-size: 1.2rem;
            color: white;
        }
        
        .notification-badge {
            position: absolute;
            top: -2px;
            right: -2px;
            background: #e74c3c;
            color: white;
            border-radius: 50%;
            width: 18px;
            height: 18px;
            font-size: 0.7rem;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        /* Notification Dropdown */
        .notification-dropdown {
            position: absolute;
            top: 100%;
            right: 0;
            background: white;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            width: 350px;
            max-height: 400px;
            overflow-y: auto;
            z-index: 1001;
            margin-top: 0.5rem;
        }
        
        .notification-header {
            padding: 1rem;
            border-bottom: 1px solid #ecf0f1;
            background: #f8f9fa;
            border-radius: 8px 8px 0 0;
        }
        
        .notification-title {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 0.5rem;
        }
        
        .notification-subtitle {
            font-size: 0.85rem;
            color: #7f8c8d;
        }
        
        .notification-item {
            padding: 1rem;
            border-bottom: 1px solid #f1f2f6;
            transition: background-color 0.3s ease;
            cursor: pointer;
        }
        
        .notification-item:hover {
            background: #f8f9fa;
        }
        
        .notification-item:last-child {
            border-bottom: none;
            border-radius: 0 0 8px 8px;
        }
        
        .notification-content {
            display: flex;
            align-items: flex-start;
            gap: 0.8rem;
        }
        
        .notification-icon {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            flex-shrink: 0;
        }
        
        .notification-icon.due-soon {
            background: #fff3cd;
            color: #856404;
        }
        
        .notification-icon.overdue {
            background: #f8d7da;
            color: #721c24;
        }
        
        .notification-icon.scheduled {
            background: #d1ecf1;
            color: #0c5460;
        }
        
        .notification-text {
            flex: 1;
        }
        
        .notification-primary {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 0.3rem;
            font-size: 0.9rem;
        }
        
        .notification-secondary {
            font-size: 0.8rem;
            color: #7f8c8d;
            line-height: 1.4;
        }
        
        .notification-time {
            font-size: 0.75rem;
            color: #95a5a6;
            margin-top: 0.3rem;
        }
        
        /* E-Signature Modal */
        .signature-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        }
        
        .signature-content {
            background: white;
            border-radius: 12px;
            padding: 2rem;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
            animation: signatureSlideIn 0.3s ease-out;
        }
        
        @keyframes signatureSlideIn {
            from {
                opacity: 0;
                transform: translateY(-30px) scale(0.9);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .signature-header {
            text-align: center;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #ecf0f1;
        }
        
        .signature-title {
            font-size: 1.4rem;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 0.5rem;
        }
        
        .signature-subtitle {
            color: #7f8c8d;
            font-size: 0.9rem;
        }
        
        .review-section {
            background: #f8f9fa;
            padding: 1.5rem;
            border-radius: 8px;
            margin-bottom: 2rem;
            border-left: 4px solid #3498db;
        }
        
        .review-title {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 1rem;
            font-size: 1rem;
        }
        
        .review-grid {
            display: grid;
            grid-template-columns: auto 1fr;
            gap: 0.5rem 1.5rem;
            margin-bottom: 1rem;
        }
        
        .review-label {
            color: #7f8c8d;
            font-weight: 500;
            font-size: 0.9rem;
        }
        
        .review-value {
            color: #2c3e50;
            font-weight: 600;
            font-size: 0.9rem;
        }
        
        .status-pass {
            color: #27ae60;
        }
        
        .status-pending {
            color: #f39c12;
        }
        
        .signature-form {
            background: #fff;
            padding: 1.5rem;
            border: 2px solid #3498db;
            border-radius: 8px;
            margin-bottom: 2rem;
        }
        
        .signature-form-title {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 1rem;
            font-size: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .signature-input-group {
            margin-bottom: 1rem;
        }
        
        .signature-label {
            display: block;
            font-weight: 500;
            color: #2c3e50;
            margin-bottom: 0.5rem;
            font-size: 0.9rem;
        }
        
        .signature-input {
            width: 100%;
            padding: 0.8rem;
            border: 2px solid #e1e5e9;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: border-color 0.3s ease;
        }
        
        .signature-input:focus {
            outline: none;
            border-color: #3498db;
            box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
        }
        
        .signature-password {
            position: relative;
        }
        
        .password-toggle {
            position: absolute;
            right: 0.8rem;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            cursor: pointer;
            color: #7f8c8d;
            font-size: 0.9rem;
        }
        
        .compliance-notice {
            background: #e8f4fd;
            border: 1px solid #bee5eb;
            border-radius: 6px;
            padding: 1rem;
            margin-bottom: 2rem;
            font-size: 0.85rem;
            line-height: 1.5;
        }
        
        .compliance-title {
            font-weight: 600;
            color: #0c5460;
            margin-bottom: 0.5rem;
        }
        
        .compliance-text {
            color: #0c5460;
        }
        
        .signature-actions {
            display: flex;
            gap: 1rem;
            justify-content: space-between;
        }
        
        .btn-danger {
            background: #e74c3c;
            color: white;
        }
        
        .btn-danger:hover {
            background: #c0392b;
        }
        
        /* Simple Sync Popup */
        .sync-popup {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            z-index: 3000;
            text-align: center;
            min-width: 300px;
            animation: popupSlideIn 0.3s ease-out;
        }
        
        .sync-popup-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 2999;
        }
        
        @keyframes popupSlideIn {
            from {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        .sync-popup-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .sync-popup-title {
            font-size: 1.3rem;
            font-weight: 600;
            color: #27ae60;
            margin-bottom: 0.5rem;
        }
        
        .sync-popup-message {
            color: #7f8c8d;
            margin-bottom: 2rem;
        }
        
        .sync-popup-close {
            background: #3498db;
            color: white;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 6px;
            cursor: pointer;
            font-size: 1rem;
        }
        
        .sync-popup-close:hover {
            background: #2980b9;
        }
        
        /* Data Entry Method Styles */
        .data-method-section {
            background: #f8f9fa;
            border: 2px solid #dee2e6;
            border-radius: 8px;
            padding: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .method-header {
            margin-bottom: 1rem;
            text-align: center;
        }
        
        .method-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        
        .method-option {
            background: white;
            border: 2px solid #e1e5e9;
            border-radius: 8px;
            padding: 1.2rem;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 1rem;
            position: relative;
        }
        
        .method-option:hover {
            border-color: #3498db;
            box-shadow: 0 4px 12px rgba(52, 152, 219, 0.15);
        }
        
        .method-option.selected {
            border-color: #3498db;
            background: #e8f4fd;
            box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
        }
        
        .method-icon {
            font-size: 2rem;
            flex-shrink: 0;
        }
        
        .method-content {
            flex: 1;
        }
        
        .method-title {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 0.3rem;
            font-size: 1rem;
        }
        
        .method-description {
            color: #7f8c8d;
            font-size: 0.85rem;
        }
        
        .method-radio {
            width: 20px;
            height: 20px;
            border: 2px solid #bdc3c7;
            border-radius: 50%;
            position: relative;
            flex-shrink: 0;
        }
        
        .method-radio.selected {
            border-color: #3498db;
        }
        
        .method-radio.selected::after {
            content: '';
            position: absolute;
            top: 4px;
            left: 4px;
            width: 8px;
            height: 8px;
            background: #3498db;
            border-radius: 50%;
        }
        
        .connected-info {
            background: white;
            border: 1px solid #dee2e6;
            border-radius: 6px;
            padding: 1rem;
        }
        
        .connected-status {
            margin-bottom: 1rem;
        }
        
        .status-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.5rem 0;
            border-bottom: 1px solid #f1f2f6;
        }
        
        .status-item:last-child {
            border-bottom: none;
        }
        
        .status-label {
            font-weight: 500;
            color: #2c3e50;
        }
        
        .status-value {
            color: #27ae60;
            font-weight: 600;
            font-size: 0.9rem;
        }
        
        .auto-capture-controls {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }
        
        .auto-capture-active {
            background: #d4edda !important;
            border-color: #27ae60 !important;
            color: #155724 !important;
        }
        
        @media (max-width: 768px) {
            .method-options {
                grid-template-columns: 1fr;
            }
            
            .auto-capture-controls {
                flex-direction: column;
            }
        }
        
        /* Layout */
        .app-layout {
            display: flex;
            min-height: calc(100vh - 80px);
        }
        
        /* Side Navigation */
        .side-nav {
            width: 250px;
            background: linear-gradient(180deg, #2c3e50 0%, #34495e 100%);
            padding: 1.5rem 0;
            box-shadow: 2px 0 10px rgba(0,0,0,0.1);
        }
        
        .nav-tab {
            display: flex;
            align-items: center;
            width: 100%;
            padding: 1rem 1.5rem;
            background: none;
            border: none;
            color: #bdc3c7;
            cursor: pointer;
            font-size: 0.95rem;
            transition: all 0.3s ease;
            text-align: left;
            gap: 0.75rem;
        }
        
        .nav-tab:hover {
            background: rgba(255,255,255,0.1);
            color: white;
        }
        
        .nav-tab.active {
            background: linear-gradient(90deg, #3498db 0%, #2980b9 100%);
            color: white;
            font-weight: 600;
            border-right: 4px solid #1abc9c;
        }
        
        .nav-icon {
            font-size: 1.2rem;
            width: 20px;
        }
        
        /* Main Content */
        .main-content {
            flex: 1;
            padding: 2rem;
            background: #f8f9fa;
            overflow-y: auto;
        }
        
        .tab-content {
            display: none;
        }
        
        .tab-content.active {
            display: block;
        }
        
        /* Quick Actions */
        .quick-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 2rem;
        }
        
        .quick-action {
            background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
            color: white;
            padding: 1.5rem;
            border-radius: 12px;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s ease;
            border: none;
            font-size: 1rem;
        }
        
        .quick-action:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(52, 152, 219, 0.3);
        }
        
        .quick-action.scan {
            background: linear-gradient(135deg, #e67e22 0%, #d35400 100%);
        }
        
        /* Section Titles */
        .section-title {
            font-size: 1.3rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: #2c3e50;
        }
        
        /* Calibration Cards */
        .calibration-card {
            background: white;
            border: 1px solid #e1e5e9;
            border-radius: 8px;
            padding: 1.5rem;
            margin-bottom: 1rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
        }
        
        .calibration-card:hover {
            box-shadow: 0 4px 16px rgba(0,0,0,0.15);
            transform: translateY(-1px);
        }
        
        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .instrument-id {
            font-size: 1.1rem;
            font-weight: 600;
            color: #2c3e50;
        }
        
        .priority-badge {
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 500;
        }
        
        .priority-high {
            background: #fff5f5;
            color: #e53e3e;
            border: 1px solid #fed7d7;
        }
        
        .priority-medium {
            background: #fffbeb;
            color: #d69e2e;
            border: 1px solid #feebc8;
        }
        
        .priority-low {
            background: #f0fff4;
            color: #38a169;
            border: 1px solid #c6f6d5;
        }
        
        .card-details {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.5rem;
            margin-bottom: 1rem;
            font-size: 0.9rem;
        }
        
        .detail-label {
            color: #666;
        }
        
        .detail-value {
            font-weight: 500;
        }
        
        .card-actions {
            display: flex;
            gap: 0.5rem;
        }
        
        .btn {
            padding: 0.6rem 1.2rem;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
            text-align: center;
        }
        
        .btn-primary {
            background: #3498db;
            color: white;
        }
        
        .btn-primary:hover {
            background: #2980b9;
        }
        
        .btn-secondary {
            background: #95a5a6;
            color: white;
        }
        
        .btn-secondary:hover {
            background: #7f8c8d;
        }
        
        .btn-success {
            background: #27ae60;
            color: white;
        }
        
        .btn-warning {
            background: #f39c12;
            color: white;
        }
        
        /* Calibration Form Styles */
        .calibration-form {
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            max-width: 100%;
            overflow-x: auto;
        }
        
        .form-header {
            text-align: center;
            margin-bottom: 2rem;
            border-bottom: 2px solid #2c3e50;
            padding-bottom: 1rem;
        }
        
        .form-header h2 {
            font-size: 1.5rem;
            font-weight: bold;
            color: #2c3e50;
            margin-bottom: 0.5rem;
        }
        
        .form-header h3 {
            font-size: 1.2rem;
            color: #34495e;
        }
        
        .form-section {
            margin-bottom: 2rem;
        }
        
        .form-row {
            display: flex;
            gap: 2rem;
            margin-bottom: 1rem;
            align-items: end;
        }
        
        .form-group {
            display: flex;
            flex-direction: column;
            flex: 1;
            gap: 0.5rem;
        }
        
        .form-group label {
            font-weight: 600;
            color: #2c3e50;
            font-size: 0.9rem;
        }
        
        .form-input {
            padding: 0.6rem;
            border: 1px solid #bdc3c7;
            border-radius: 4px;
            font-size: 0.9rem;
        }
        
        .form-input.small {
            width: 80px;
        }
        
        .form-input:focus {
            outline: none;
            border-color: #3498db;
        }
        
        .environmental-section {
            background: #f8f9fa;
            padding: 1rem;
            border-radius: 6px;
            margin-bottom: 1.5rem;
        }
        
        .data-table-container {
            margin-bottom: 2rem;
        }
        
        .data-table-container h4 {
            background: #34495e;
            color: white;
            padding: 0.8rem;
            margin: 0 0 1rem 0;
            font-size: 1rem;
            text-align: center;
        }
        
        .calibration-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 1rem;
            font-size: 0.85rem;
        }
        
        .calibration-table th {
            background: #ecf0f1;
            border: 1px solid #bdc3c7;
            padding: 0.6rem 0.4rem;
            text-align: center;
            font-weight: 600;
            color: #2c3e50;
            font-size: 0.8rem;
            line-height: 1.2;
        }
        
        .calibration-table td {
            border: 1px solid #bdc3c7;
            padding: 0.2rem;
            text-align: center;
        }
        
        .table-input {
            width: 100%;
            border: none;
            padding: 0.4rem;
            font-size: 0.85rem;
            text-align: center;
            background: transparent;
        }
        
        .table-input:focus {
            outline: 1px solid #3498db;
            background: #fff;
        }
        
        .tolerance-section {
            background: #f8f9fa;
            padding: 0.8rem;
            border-radius: 4px;
        }
        
        .tolerance-row {
            display: flex;
            gap: 2rem;
            align-items: center;
            font-size: 0.9rem;
            font-weight: 500;
        }
        
        .tolerance-option {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 4px;
            transition: background-color 0.3s ease;
        }
        
        .tolerance-option:hover {
            background-color: rgba(52, 152, 219, 0.1);
        }
        
        .tolerance-checkbox {
            width: 18px;
            height: 18px;
            border: 2px solid #bdc3c7;
            border-radius: 3px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .tolerance-checkbox.selected {
            background-color: #3498db;
            border-color: #3498db;
            color: white;
        }
        
        .tolerance-checkbox.selected::before {
            content: '✓';
            font-weight: bold;
            font-size: 12px;
        }
        
        .form-actions {
            display: flex;
            justify-content: space-between;
            gap: 1rem;
            margin-top: 2rem;
            padding-top: 1.5rem;
            border-top: 1px solid #bdc3c7;
        }
        
        /* Asset Search */
        .search-container {
            position: relative;
            margin-bottom: 2rem;
        }
        
        .search-input {
            width: 100%;
            padding: 1rem;
            font-size: 1rem;
            border: 2px solid #e1e5e9;
            border-radius: 8px;
            transition: border-color 0.3s ease;
        }
        
        .search-input:focus {
            outline: none;
            border-color: #3498db;
        }
        
        .search-suggestions {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border: 1px solid #e1e5e9;
            border-top: none;
            border-radius: 0 0 8px 8px;
            max-height: 200px;
            overflow-y: auto;
            z-index: 10;
        }
        
        .suggestion {
            padding: 0.8rem;
            cursor: pointer;
            border-bottom: 1px solid #f8f9fa;
        }
        
        .suggestion:hover {
            background: #f8f9fa;
        }
        
        .hidden {
            display: none !important;
        }
        
        /* Popup Modal Styles */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        
        .modal-content {
            background: white;
            border-radius: 12px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: modalSlideIn 0.3s ease-out;
        }
        
        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: translateY(-20px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #ecf0f1;
        }
        
        .modal-title {
            font-size: 1.3rem;
            font-weight: 600;
            color: #2c3e50;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #95a5a6;
            padding: 0.5rem;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .modal-close:hover {
            background: #ecf0f1;
            color: #e74c3c;
        }
        
        .modal-section {
            margin-bottom: 1.5rem;
        }
        
        .modal-section-title {
            font-size: 1rem;
            font-weight: 600;
            color: #34495e;
            margin-bottom: 0.8rem;
            padding-bottom: 0.5rem;
            border-bottom: 1px solid #ecf0f1;
        }
        
        .modal-detail-grid {
            display: grid;
            grid-template-columns: auto 1fr;
            gap: 0.5rem 1rem;
            margin-bottom: 1rem;
        }
        
        .modal-detail-label {
            color: #7f8c8d;
            font-weight: 500;
            font-size: 0.9rem;
        }
        
        .modal-detail-value {
            color: #2c3e50;
            font-weight: 600;
        }
        
        .status-indicator {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 500;
        }
        
        .status-overdue {
            background: #fff5f5;
            color: #e53e3e;
            border: 1px solid #fed7d7;
        }
        
        .status-due-soon {
            background: #fffbeb;
            color: #d69e2e;
            border: 1px solid #feebc8;
        }
        
        .status-scheduled {
            background: #f0fff4;
            color: #38a169;
            border: 1px solid #c6f6d5;
        }
        
        .calibration-history {
            max-height: 200px;
            overflow-y: auto;
        }
        
        .history-item {
            background: #f8f9fa;
            padding: 0.8rem;
            border-radius: 6px;
            margin-bottom: 0.5rem;
            border-left: 4px solid #3498db;
        }
        
        .history-date {
            font-weight: 600;
            color: #2c3e50;
            font-size: 0.9rem;
        }
        
        .history-result {
            font-size: 0.85rem;
            color: #7f8c8d;
        }
        
        /* Mobile Responsive */
        @media (max-width: 768px) {
            .app-layout {
                flex-direction: column;
            }
            
            .side-nav {
                width: 100%;
                padding: 1rem 0;
                display: flex;
                overflow-x: auto;
            }
            
            .nav-tab {
                min-width: 120px;
                padding: 0.8rem;
                font-size: 0.8rem;
            }
            
            .main-content {
                padding: 1rem;
            }
            
            .quick-actions {
                grid-template-columns: 1fr;
            }
            
            .card-details {
                grid-template-columns: 1fr;
            }
            
            .form-row {
                flex-direction: column;
                gap: 1rem;
            }
            
            .form-actions {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <div class="app-container">
        <!-- Header -->
        <header class="header">
            <div class="logo">📊 CalibTech Pro</div>
            <div class="user-info">
                <div class="connection-status">
                    <span class="status-dot" id="connectionDot"></span>
                    <span id="connectionText">Online</span>
                </div>
                
                <!-- Notification Bell -->
                <div class="notification-bell" onclick="toggleNotifications()" id="notificationBell">
                    <span class="bell-icon">🔔</span>
                    <span class="notification-badge" id="notificationBadge">4</span>
                    
                    <!-- Notification Dropdown -->
                    <div class="notification-dropdown hidden" id="notificationDropdown" onclick="event.stopPropagation()">
                        <div class="notification-header">
                            <div class="notification-title">Scheduled Calibrations</div>
                            <div class="notification-subtitle">Upcoming samples and due dates</div>
                        </div>
                        
                        <div class="notification-item">
                            <div class="notification-content">
                                <div class="notification-icon overdue">⚠️</div>
                                <div class="notification-text">
                                    <div class="notification-primary">DVM-001 - Fluke 8846A</div>
                                    <div class="notification-secondary">Calibration overdue • Lab A - Bench 3</div>
                                    <div class="notification-time">Due: Aug 15, 2025 (5 days ago)</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="notification-item">
                            <div class="notification-content">
                                <div class="notification-icon due-soon">📅</div>
                                <div class="notification-text">
                                    <div class="notification-primary">OSC-003 - Tektronix MSO64</div>
                                    <div class="notification-secondary">Due soon • Lab B - Station 1</div>
                                    <div class="notification-time">Due: Aug 22, 2025 (2 days)</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="notification-item">
                            <div class="notification-content">
                                <div class="notification-icon scheduled">📋</div>
                                <div class="notification-text">
                                    <div class="notification-primary">PWR-007 - Keysight E36312A</div>
                                    <div class="notification-secondary">Scheduled calibration • Lab A - Bench 5</div>
                                    <div class="notification-time">Due: Aug 30, 2025 (10 days)</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="notification-item">
                            <div class="notification-content">
                                <div class="notification-icon scheduled">🔬</div>
                                <div class="notification-text">
                                    <div class="notification-primary">TEMP-005 - Fluke 1594A</div>
                                    <div class="notification-secondary">Monthly temperature calibration • Lab C</div>
                                    <div class="notification-time">Due: Sep 1, 2025 (12 days)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <span>👤 John Smith (Technician)</span>
            </div>
        </header>

        <div class="app-layout">
            <!-- Side Navigation -->
            <nav class="side-nav">
                <button class="nav-tab active" onclick="showTab('dashboard')">
                    <span class="nav-icon">📊</span>
                    Dashboard
                </button>
                <button class="nav-tab" onclick="showTab('calibrations')">
                    <span class="nav-icon">🔧</span>
                    Calibrations
                </button>
                <button class="nav-tab" onclick="showTab('assets')">
                    <span class="nav-icon">🔍</span>
                    Asset Search
                </button>
                <button class="nav-tab" onclick="showTab('data')">
                    <span class="nav-icon">💾</span>
                    Data
                </button>
                <button class="nav-tab" onclick="showTab('equipment')">
                    <span class="nav-icon">🔌</span>
                    Connect Equipment
                </button>
                <button class="nav-tab" onclick="showTab('reporting')">
                    <span class="nav-icon">📊</span>
                    Reports & Analytics
                </button>
            </nav>

            <!-- Main Content -->
            <main class="main-content">
                <!-- Dashboard Tab -->
                <div id="dashboard" class="tab-content active">
                    <!-- Quick Actions -->
                    <div class="quick-actions">
                        <button class="quick-action scan" onclick="simulateBarcodeScan()">
                            📱 Scan Barcode/QR
                        </button>
                        <button class="quick-action" onclick="showTab('assets')">
                            🔍 Search Assets
                        </button>
                    </div>

                    <!-- My Work Queue -->
                    <section>
                        <h2 class="section-title">📋 My Assigned Calibrations (4)</h2>
                        
                        <div class="calibration-card">
                            <div class="card-header">
                                <div class="instrument-id">DVM-001 - Fluke 8846A</div>
                                <div class="priority-badge priority-high">Overdue</div>
                            </div>
                            <div class="card-details">
                                <div><span class="detail-label">Location:</span> <span class="detail-value">Lab A - Bench 3</span></div>
                                <div><span class="detail-label">Due Date:</span> <span class="detail-value">Aug 15, 2025</span></div>
                                <div><span class="detail-label">Last Cal:</span> <span class="detail-value">Aug 15, 2024</span></div>
                                <div><span class="detail-label">Procedure:</span> <span class="detail-value">DMM-STD-001</span></div>
                            </div>
                            <div class="card-actions">
                                <button class="btn btn-primary" onclick="startCalibration('DVM-001 - Fluke 8846A')">Start Calibration</button>
                                <button class="btn btn-secondary" onclick="viewDetails('DVM-001')">View Details</button>
                            </div>
                        </div>

                        <div class="calibration-card">
                            <div class="card-header">
                                <div class="instrument-id">OSC-003 - Tektronix MSO64</div>
                                <div class="priority-badge priority-medium">Due Soon</div>
                            </div>
                            <div class="card-details">
                                <div><span class="detail-label">Location:</span> <span class="detail-value">Lab B - Station 1</span></div>
                                <div><span class="detail-label">Due Date:</span> <span class="detail-value">Aug 22, 2025</span></div>
                                <div><span class="detail-label">Last Cal:</span> <span class="detail-value">Aug 22, 2024</span></div>
                                <div><span class="detail-label">Procedure:</span> <span class="detail-value">OSC-STD-002</span></div>
                            </div>
                            <div class="card-actions">
                                <button class="btn btn-primary" onclick="startCalibration('OSC-003 - Tektronix MSO64')">Start Calibration</button>
                                <button class="btn btn-secondary" onclick="viewDetails('OSC-003')">View Details</button>
                            </div>
                        </div>

                        <div class="calibration-card">
                            <div class="card-header">
                                <div class="instrument-id">PWR-007 - Keysight E36312A</div>
                                <div class="priority-badge priority-low">Scheduled</div>
                            </div>
                            <div class="card-details">
                                <div><span class="detail-label">Location:</span> <span class="detail-value">Lab A - Bench 5</span></div>
                                <div><span class="detail-label">Due Date:</span> <span class="detail-value">Aug 30, 2025</span></div>
                                <div><span class="detail-label">Last Cal:</span> <span class="detail-value">Aug 30, 2024</span></div>
                                <div><span class="detail-label">Procedure:</span> <span class="detail-value">PWR-STD-003</span></div>
                            </div>
                            <div class="card-actions">
                                <button class="btn btn-primary" onclick="startCalibration('PWR-007 - Keysight E36312A')">Start Calibration</button>
                                <button class="btn btn-secondary" onclick="viewDetails('PWR-007')">View Details</button>
                            </div>
                        </div>
                    </section>
                </div>

                <!-- Calibrations Tab -->
                <div id="calibrations" class="tab-content">
                    <!-- Before Data Form -->
                    <div id="beforeDataForm" class="calibration-form">
                        <div class="form-header">
                            <h2>CALIBRATION DATA SHEET FOR NIST TRACEABILITY</h2>
                            <h3 id="instrumentType">DIGITAL MULTIMETER</h3>
                        </div>
                        
                        <div class="form-section">
                            <div class="form-row">
                                <div class="form-group">
                                    <label>CUSTOMER NAME:</label>
                                    <input type="text" class="form-input" value="Acme Corporation" readonly>
                                </div>
                                <div class="form-group">
                                    <label>TEST REPORT NO:</label>
                                    <input type="text" class="form-input" value="TR-2025-0819-001" readonly>
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label>INSTRUMENT BEING CALIBRATED:</label>
                                    <input type="text" class="form-input" id="instrumentBeingCal" value="Select instrument to start..." readonly>
                                </div>
                                <div class="form-group">
                                    <label>S/N:</label>
                                    <input type="text" class="form-input" value="12345678" readonly>
                                </div>
                            </div>
                        </div>

                        <div class="environmental-section">
                            <div class="form-row">
                                <div class="form-group">
                                    <label>BEFORE DATA</label>
                                </div>
                                <div class="form-group">
                                    <label>TEMP:</label>
                                    <input type="number" class="form-input small" value="23.2" step="0.1">
                                    <span>°C</span>
                                </div>
                                <div class="form-group">
                                    <label>HUMIDITY:</label>
                                    <input type="number" class="form-input small" value="48" step="1">
                                    <span>%</span>
                                </div>
                            </div>
                        </div>

                        <!-- Data Entry Method Selection -->
                        <div class="data-method-section">
                            <div class="method-header">
                                <h4 style="margin: 0; color: #2c3e50;">📊 Data Entry Method</h4>
                                <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: #7f8c8d;">Choose how to capture measurement data</p>
                            </div>
                            <div class="method-options">
                                <div class="method-option" onclick="selectDataMethod('manual')" id="manualMethod">
                                    <div class="method-icon">✏️</div>
                                    <div class="method-content">
                                        <div class="method-title">Manual Entry</div>
                                        <div class="method-description">Type measurements manually</div>
                                    </div>
                                    <div class="method-radio" id="manualRadio"></div>
                                </div>
                                <div class="method-option" onclick="selectDataMethod('connected')" id="connectedMethod">
                                    <div class="method-icon">🔗</div>
                                    <div class="method-content">
                                        <div class="method-title">Connected Instruments</div>
                                        <div class="method-description">Auto-capture from USB/Bluetooth/OPC</div>
                                    </div>
                                    <div class="method-radio" id="connectedRadio"></div>
                                </div>
                            </div>
                            
                            <!-- Connected Device Info -->
                            <div class="connected-info hidden" id="connectedInfo">
                                <div class="connected-status">
                                    <div class="status-item">
                                        <span class="status-label">📱 Bluetooth:</span>
                                        <span class="status-value">Fluke 9142 - Connected ✅</span>
                                    </div>
                                    <div class="status-item">
                                        <span class="status-label">🔌 USB:</span>
                                        <span class="status-value">Fluke 5520A - COM3 ✅</span>
                                    </div>
                                    <div class="status-item">
                                        <span class="status-label">🌐 OPC:</span>
                                        <span class="status-value">192.168.1.45 - Active ✅</span>
                                    </div>
                                </div>
                                <div class="auto-capture-controls">
                                    <button class="btn btn-primary" onclick="startAutoCapture()" id="autoCaptureBtn">
                                        📡 Start Auto-Capture
                                    </button>
                                    <button class="btn btn-secondary" onclick="testConnections()">
                                        🔧 Test Connections
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="data-table-container">
                            <h4>BEFORE DATA</h4>
                            <table class="calibration-table">
                                <thead>
                                    <tr>
                                        <th>SOURCE<br>INSTRUMENT</th>
                                        <th colspan="2">SOURCE TEMP.</th>
                                        <th>INSTRUMENT<br>READING</th>
                                        <th>INSTRUMENT<br>DEVIATION</th>
                                    </tr>
                                    <tr>
                                        <th></th>
                                        <th>Nominal</th>
                                        <th>Indicated</th>
                                        <th></th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><input type="text" class="table-input" placeholder="Fluke 5520A"></td>
                                        <td><input type="number" class="table-input" placeholder="25.0" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="25.1" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="25.0" step="0.1" onchange="calculateDeviation(this, 0)"></td>
                                        <td><input type="number" class="table-input" style="background: #f8f9fa; font-weight: 600;" readonly></td>
                                    </tr>
                                    <tr>
                                        <td><input type="text" class="table-input"></td>
                                        <td><input type="number" class="table-input" placeholder="50.0" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="50.2" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="49.9" step="0.1" onchange="calculateDeviation(this, 1)"></td>
                                        <td><input type="number" class="table-input" style="background: #f8f9fa; font-weight: 600;" readonly></td>
                                    </tr>
                                </tbody>
                            </table>
                            
                            <div class="tolerance-section">
                                <div class="tolerance-row">
                                    <div class="tolerance-option" onclick="selectTolerance('before', 'in')">
                                        <div class="tolerance-checkbox" id="beforeInTolerance"></div>
                                        <label>IN TOLERANCE</label>
                                    </div>
                                    <div class="tolerance-option" onclick="selectTolerance('before', 'out')">
                                        <div class="tolerance-checkbox" id="beforeOutTolerance"></div>
                                        <label>OUT OF TOLERANCE</label>
                                    </div>
                                    <label>* DATA OUT OF SPEC.</label>
                                </div>
                            </div>
                        </div>

                        <div class="form-actions">
                            <button class="btn btn-secondary" onclick="showTab('dashboard')">← Back to Dashboard</button>
                            <button class="btn btn-warning" onclick="saveAsDraft()">💾 Save as Draft</button>
                            <button class="btn btn-success" onclick="showAfterData()">Next: After Data →</button>
                        </div>
                    </div>

                    <!-- After Data Form -->
                    <div id="afterDataForm" class="calibration-form hidden">
                        <div class="form-header">
                            <h2>CALIBRATION DATA SHEET FOR NIST TRACEABILITY</h2>
                            <h3 id="instrumentTypeAfter">DIGITAL MULTIMETER</h3>
                            <div style="background: #e8f5e8; padding: 0.8rem; border-radius: 6px; margin-top: 1rem;">
                                <strong>📋 After Calibration Data Entry</strong>
                                <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: #2d5016;">
                                    Complete the measurements after performing any necessary adjustments to the instrument.
                                </p>
                            </div>
                        </div>
                        
                        <div class="form-section">
                            <div class="form-row">
                                <div class="form-group">
                                    <label>INSTRUMENT BEING CALIBRATED:</label>
                                    <input type="text" class="form-input" id="instrumentBeingCalAfter" value="Select instrument to start..." readonly>
                                </div>
                                <div class="form-group">
                                    <label>CALIBRATION STATUS:</label>
                                    <select class="form-input">
                                        <option>No Adjustment Required</option>
                                        <option>Minor Adjustment Made</option>
                                        <option>Major Adjustment Made</option>
                                        <option>Repair Required</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div class="environmental-section">
                            <div class="form-row">
                                <div class="form-group">
                                    <label>AFTER DATA</label>
                                </div>
                                <div class="form-group">
                                    <label>TEMP:</label>
                                    <input type="number" class="form-input small" value="23.4" step="0.1">
                                    <span>°C</span>
                                </div>
                                <div class="form-group">
                                    <label>HUMIDITY:</label>
                                    <input type="number" class="form-input small" value="47" step="1">
                                    <span>%</span>
                                </div>
                            </div>
                        </div>

                        <!-- Data Entry Method Selection for After Data -->
                        <div class="data-method-section">
                            <div class="method-header">
                                <h4 style="margin: 0; color: #2c3e50;">📊 After Data Entry Method</h4>
                                <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: #7f8c8d;">Choose how to capture post-calibration measurements</p>
                            </div>
                            <div class="method-options">
                                <div class="method-option" onclick="selectAfterDataMethod('manual')" id="afterManualMethod">
                                    <div class="method-icon">✏️</div>
                                    <div class="method-content">
                                        <div class="method-title">Manual Entry</div>
                                        <div class="method-description">Type measurements manually</div>
                                    </div>
                                    <div class="method-radio" id="afterManualRadio"></div>
                                </div>
                                <div class="method-option" onclick="selectAfterDataMethod('connected')" id="afterConnectedMethod">
                                    <div class="method-icon">🔗</div>
                                    <div class="method-content">
                                        <div class="method-title">Connected Instruments</div>
                                        <div class="method-description">Auto-capture from USB/Bluetooth/OPC</div>
                                    </div>
                                    <div class="method-radio" id="afterConnectedRadio"></div>
                                </div>
                            </div>
                            
                            <!-- Connected Device Info for After Data -->
                            <div class="connected-info hidden" id="afterConnectedInfo">
                                <div class="connected-status">
                                    <div class="status-item">
                                        <span class="status-label">📱 Bluetooth:</span>
                                        <span class="status-value">Fluke 9142 - Connected ✅</span>
                                    </div>
                                    <div class="status-item">
                                        <span class="status-label">🔌 USB:</span>
                                        <span class="status-value">Fluke 5520A - COM3 ✅</span>
                                    </div>
                                    <div class="status-item">
                                        <span class="status-label">🌐 OPC:</span>
                                        <span class="status-value">192.168.1.45 - Active ✅</span>
                                    </div>
                                </div>
                                <div class="auto-capture-controls">
                                    <button class="btn btn-primary" onclick="startAfterAutoCapture()" id="afterAutoCaptureBtn">
                                        📡 Start Auto-Capture
                                    </button>
                                    <button class="btn btn-secondary" onclick="testConnections()">
                                        🔧 Test Connections
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="data-table-container">
                            <h4>AFTER DATA</h4>
                            <table class="calibration-table">
                                <thead>
                                    <tr>
                                        <th>SOURCE<br>INSTRUMENT</th>
                                        <th colspan="2">SOURCE TEMP.</th>
                                        <th>INSTRUMENT<br>READING</th>
                                        <th>INSTRUMENT<br>DEVIATION</th>
                                    </tr>
                                    <tr>
                                        <th></th>
                                        <th>Nominal</th>
                                        <th>Indicated</th>
                                        <th></th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><input type="text" class="table-input" placeholder="Fluke 5520A"></td>
                                        <td><input type="number" class="table-input" placeholder="25.0" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="25.1" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="25.1" step="0.1" onchange="calculateDeviation(this, 2)"></td>
                                        <td><input type="number" class="table-input" style="background: #f8f9fa; font-weight: 600;" readonly></td>
                                    </tr>
                                    <tr>
                                        <td><input type="text" class="table-input"></td>
                                        <td><input type="number" class="table-input" placeholder="50.0" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="50.2" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="50.0" step="0.1" onchange="calculateDeviation(this, 3)"></td>
                                        <td><input type="number" class="table-input" style="background: #f8f9fa; font-weight: 600;" readonly></td>
                                    </tr>
                                    <tr>
                                        <td><input type="text" class="table-input"></td>
                                        <td><input type="number" class="table-input" placeholder="75.0" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="75.1" step="0.1"></td>
                                        <td><input type="number" class="table-input" placeholder="74.9" step="0.1" onchange="calculateDeviation(this, 4)"></td>
                                        <td><input type="number" class="table-input" style="background: #f8f9fa; font-weight: 600;" readonly></td>
                                    </tr>
                                </tbody>
                            </table>
                            
                            <div class="tolerance-section">
                                <div class="tolerance-row">
                                    <div class="tolerance-option" onclick="selectTolerance('after', 'in')">
                                        <div class="tolerance-checkbox" id="afterInTolerance"></div>
                                        <label>IN TOLERANCE</label>
                                    </div>
                                    <div class="tolerance-option" onclick="selectTolerance('after', 'out')">
                                        <div class="tolerance-checkbox" id="afterOutTolerance"></div>
                                        <label>OUT OF TOLERANCE</label>
                                    </div>
                                    <label>* DATA OUT OF SPEC.</label>
                                </div>
                            </div>
                        </div>

                        <!-- Standards Section -->
                        <div class="data-table-container">
                            <h4>Standard Instrument Description</h4>
                            <table class="calibration-table">
                                <thead>
                                    <tr>
                                        <th>NIST<br>NO.</th>
                                        <th>DESCRIPTION</th>
                                        <th>MODEL NO.</th>
                                        <th>SERIAL NO.</th>
                                        <th>CALIB<br>DATE</th>
                                        <th>CALIB<br>DUE</th>
                                        <th>MFG</th>
                                        <th>TEST<br>NO.</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><input type="text" class="table-input" value="REF-001"></td>
                                        <td><input type="text" class="table-input" value="Multi-Product Calibrator"></td>
                                        <td><input type="text" class="table-input" value="5520A"></td>
                                        <td><input type="text" class="table-input" value="FL987654"></td>
                                        <td><input type="date" class="table-input" value="2025-02-15"></td>
                                        <td><input type="date" class="table-input" value="2026-02-15"></td>
                                        <td><input type="text" class="table-input" value="Fluke"></td>
                                        <td><input type="text" class="table-input" value="CAL-2025-045"></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Notes and Signatures -->
                        <div class="form-section">
                            <div class="form-row">
                                <div class="form-group">
                                    <label>CALIBRATION NOTES:</label>
                                    <textarea class="form-input" style="min-height: 80px; resize: vertical;" placeholder="Enter any calibration notes, adjustments made, or observations..."></textarea>
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label>CONDUCTED BY:</label>
                                    <input type="text" class="form-input" value="John Smith (Technician)" readonly>
                                </div>
                                <div class="form-group">
                                    <label>DATE:</label>
                                    <input type="date" class="form-input" value="2025-08-20" readonly>
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Q.C. ACCEPTANCE:</label>
                                    <input type="text" class="form-input" placeholder="Pending Review..." readonly>
                                </div>
                                <div class="form-group">
                                    <label>DATE:</label>
                                    <input type="date" class="form-input" readonly>
                                </div>
                            </div>
                        </div>

                        <div class="form-actions">
                            <button class="btn btn-secondary" onclick="showBeforeData()">← Back to Before Data</button>
                            <button class="btn btn-warning" onclick="saveAsDraft()">💾 Save as Draft</button>
                            <button class="btn btn-success" onclick="submitForReview()">📤 Submit for Review</button>
                        </div>
                    </div>
                </div>

                <!-- Asset Search Tab -->
                <div id="assets" class="tab-content">
                    <h2 class="section-title">🔍 Asset Search</h2>
                    
                    <div class="search-container">
                        <div style="display: flex; gap: 0.5rem; align-items: center;">
                            <input type="text" class="search-input" placeholder="Enter Asset ID, Serial Number, or scan barcode..." 
                                   onkeyup="handleSearch(this.value)" id="assetSearch" style="flex: 1;">
                            <button class="btn btn-primary" onclick="scanBarcodeFromAssets()" style="padding: 1rem; white-space: nowrap;">
                                📱 Scan Barcode
                            </button>
                        </div>
                        <div class="search-suggestions hidden" id="searchSuggestions">
                            <div class="suggestion" onclick="selectAsset('DVM-001')">
                                <strong>DVM-001</strong> - Fluke 8846A Digital Multimeter<br>
                                <small>Serial: 12345678 | Location: Lab A - Bench 3</small>
                            </div>
                            <div class="suggestion" onclick="selectAsset('OSC-003')">
                                <strong>OSC-003</strong> - Tektronix MSO64 Oscilloscope<br>
                                <small>Serial: TEK987654 | Location: Lab B - Station 1</small>
                            </div>
                        </div>
                    </div>

                    <div id="assetDetails" class="calibration-card hidden">
                        <div class="card-header">
                            <div class="instrument-id" id="selectedAssetId">Asset Details</div>
                            <div class="priority-badge priority-high" id="selectedAssetStatus">Status</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Serial Number:</span> <span class="detail-value" id="selectedSerial">-</span></div>
                            <div><span class="detail-label">Location:</span> <span class="detail-value" id="selectedLocation">-</span></div>
                            <div><span class="detail-label">Due Date:</span> <span class="detail-value" id="selectedDueDate">-</span></div>
                            <div><span class="detail-label">Last Cal:</span> <span class="detail-value" id="selectedLastCal">-</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="startCalibrationFromSearch()">Start Calibration</button>
                            <button class="btn btn-secondary" onclick="viewDetailsFromSearch()">View Full History</button>
                        </div>
                    </div>
                </div>

                <!-- Connect Equipment Tab -->
                <div id="equipment" class="tab-content">
                    <h2 class="section-title">🔌 Connect Equipment</h2>
                    
                    <!-- Connection Methods -->
                    <div class="quick-actions">
                        <button class="quick-action" onclick="scanForDevices('usb')" style="background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);">
                            🔌 Scan USB Devices
                        </button>
                        <button class="quick-action" onclick="scanForDevices('bluetooth')" style="background: linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%);">
                            📶 Scan Bluetooth
                        </button>
                    </div>

                    <div class="quick-actions">
                        <button class="quick-action" onclick="scanForDevices('ethernet')" style="background: linear-gradient(135deg, #e67e22 0%, #d35400 100%);">
                            🌐 Ethernet/OPC
                        </button>
                        <button class="quick-action" onclick="scanForDevices('serial')" style="background: linear-gradient(135deg, #27ae60 0%, #229954 100%);">
                            ⚡ Serial/RS232
                        </button>
                    </div>

                    <!-- Connected Devices -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">🔗 Connected Calibrators</div>
                            <div class="priority-badge priority-low">3 Active</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Fluke 5520A:</span> <span class="detail-value">USB - COM3 ✅</span></div>
                            <div><span class="detail-label">Keysight 34461A:</span> <span class="detail-value">Ethernet - 192.168.1.45 ✅</span></div>
                            <div><span class="detail-label">Fluke 9142:</span> <span class="detail-value">Bluetooth - Connected ✅</span></div>
                            <div><span class="detail-label">Status:</span> <span class="detail-value">All devices responding</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="testConnections()">Test All Connections</button>
                            <button class="btn btn-secondary" onclick="refreshDevices()">Refresh</button>
                        </div>
                    </div>

                    <!-- Available Devices -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">📡 Available Devices</div>
                            <div class="priority-badge priority-medium">Scan Results</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">USB Ports:</span> <span class="detail-value">4 ports scanned</span></div>
                            <div><span class="detail-label">Bluetooth:</span> <span class="detail-value">2 devices found</span></div>
                            <div><span class="detail-label">Network:</span> <span class="detail-value">5 IP addresses responding</span></div>
                            <div><span class="detail-label">Last Scan:</span> <span class="detail-value">2 minutes ago</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="showAvailableDevices()">View All Devices</button>
                            <button class="btn btn-secondary" onclick="addManualConnection()">Manual Setup</button>
                        </div>
                    </div>

                    <!-- Connection Configuration -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">⚙️ Connection Settings</div>
                            <div class="priority-badge priority-low">Configuration</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Auto-Detection:</span> <span class="detail-value">Enabled</span></div>
                            <div><span class="detail-label">Timeout:</span> <span class="detail-value">30 seconds</span></div>
                            <div><span class="detail-label">Data Capture:</span> <span class="detail-value">Automatic</span></div>
                            <div><span class="detail-label">Error Handling:</span> <span class="detail-value">Retry 3 times</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="openConnectionSettings()">Configure Settings</button>
                            <button class="btn btn-secondary" onclick="viewConnectionLogs()">View Logs</button>
                        </div>
                    </div>

                    <!-- OPC/SCADA Integration -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">🏭 OPC/SCADA Integration</div>
                            <div class="priority-badge priority-medium">Enterprise</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">OPC Server:</span> <span class="detail-value">192.168.1.100:48400</span></div>
                            <div><span class="detail-label">Connection Status:</span> <span class="detail-value">Connected ✅</span></div>
                            <div><span class="detail-label">Tags Monitored:</span> <span class="detail-value">12 active</span></div>
                            <div><span class="detail-label">Data Rate:</span> <span class="detail-value">1 second updates</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="configureOPC()">Configure OPC</button>
                            <button class="btn btn-secondary" onclick="viewOPCTags()">View Tags</button>
                        </div>
                    </div>
                </div>

                <!-- Data Tab -->
                <div id="data" class="tab-content">
                    <h2 class="section-title">💾 Data Management</h2>
                    
                    <div class="quick-actions">
                        <button class="quick-action" onclick="document.getElementById('syncPopupOverlay').classList.remove('hidden'); document.getElementById('syncPopup').classList.remove('hidden');">
                            🔄 Sync Offline Data
                        </button>
                        <button class="quick-action" onclick="exportData()">
                            📤 Export Data
                        </button>
                    </div>

                    <!-- Offline Data Status -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">📱 Offline Data Status</div>
                            <div class="priority-badge priority-medium">3 Records Pending</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Last Sync:</span> <span class="detail-value">2 hours ago</span></div>
                            <div><span class="detail-label">Connection:</span> <span class="detail-value">Wi-Fi Available</span></div>
                            <div><span class="detail-label">Storage Used:</span> <span class="detail-value">2.3 MB / 50 MB</span></div>
                            <div><span class="detail-label">Total Records:</span> <span class="detail-value">47 calibrations</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="document.getElementById('syncPopupOverlay').classList.remove('hidden'); document.getElementById('syncPopup').classList.remove('hidden');">Sync Now</button>
                            <button class="btn btn-secondary" onclick="viewOfflineDetails()">View Details</button>
                        </div>
                    </div>

                    <!-- Recent Calibrations -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">📋 Recent Calibrations</div>
                            <div class="priority-badge priority-low">Last 7 Days</div>
                        </div>
                        <div style="margin-top: 1rem;">
                            <!-- Calibration 1 - Pending Sync -->
                            <div style="background: #f8f9fa; padding: 1rem; border-radius: 6px; margin-bottom: 0.8rem; border-left: 4px solid #e67e22;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                    <strong>DVM-001 - Fluke 8846A</strong>
                                    <span style="background: #fff3cd; color: #856404; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">Pending Upload</span>
                                </div>
                                <div class="card-details" style="margin-bottom: 0.5rem;">
                                    <div><span class="detail-label">Completed:</span> <span class="detail-value">Aug 20, 2025 - 2:15 PM</span></div>
                                    <div><span class="detail-label">Result:</span> <span class="detail-value">✅ Pass - All points in tolerance</span></div>
                                    <div><span class="detail-label">Duration:</span> <span class="detail-value">42 minutes</span></div>
                                    <div><span class="detail-label">Data Size:</span> <span class="detail-value">1.2 MB (with images)</span></div>
                                </div>
                                <div style="font-size: 0.85rem; color: #666;">
                                    Before: 5 measurements • After: 5 measurements • Environmental data • Photos: 3
                                </div>
                            </div>

                            <!-- Calibration 2 - Pending Sync -->
                            <div style="background: #f8f9fa; padding: 1rem; border-radius: 6px; margin-bottom: 0.8rem; border-left: 4px solid #e67e22;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                    <strong>TEMP-002 - Fluke 1594A</strong>
                                    <span style="background: #fff3cd; color: #856404; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">Pending Upload</span>
                                </div>
                                <div class="card-details" style="margin-bottom: 0.5rem;">
                                    <div><span class="detail-label">Completed:</span> <span class="detail-value">Aug 20, 2025 - 11:30 AM</span></div>
                                    <div><span class="detail-label">Result:</span> <span class="detail-value">✅ Pass - Minor adjustment made</span></div>
                                    <div><span class="detail-label">Duration:</span> <span class="detail-value">1.2 hours</span></div>
                                    <div><span class="detail-label">Data Size:</span> <span class="detail-value">0.8 MB</span></div>
                                </div>
                                <div style="font-size: 0.85rem; color: #666;">
                                    Before: 8 measurements • After: 8 measurements • Adjustment notes included
                                </div>
                            </div>

                            <!-- Calibration 3 - Pending Sync -->
                            <div style="background: #f8f9fa; padding: 1rem; border-radius: 6px; margin-bottom: 0.8rem; border-left: 4px solid #e67e22;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                    <strong>PWR-007 - Keysight E36312A</strong>
                                    <span style="background: #fff3cd; color: #856404; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">Pending Upload</span>
                                </div>
                                <div class="card-details" style="margin-bottom: 0.5rem;">
                                    <div><span class="detail-label">Completed:</span> <span class="detail-value">Aug 19, 2025 - 4:45 PM</span></div>
                                    <div><span class="detail-label">Result:</span> <span class="detail-value">✅ Pass - Excellent stability</span></div>
                                    <div><span class="detail-label">Duration:</span> <span class="detail-value">28 minutes</span></div>
                                    <div><span class="detail-label">Data Size:</span> <span class="detail-value">0.3 MB</span></div>
                                </div>
                                <div style="font-size: 0.85rem; color: #666;">
                                    Before: 6 measurements • After: 6 measurements • Fast calibration
                                </div>
                            </div>

                            <!-- Calibration 4 - Synced -->
                            <div style="background: #f8f9fa; padding: 1rem; border-radius: 6px; margin-bottom: 0.8rem; border-left: 4px solid #27ae60;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                    <strong>SIG-005 - Keysight 33622A</strong>
                                    <span style="background: #d4edda; color: #155724; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">✅ Synced</span>
                                </div>
                                <div class="card-details" style="margin-bottom: 0.5rem;">
                                    <div><span class="detail-label">Completed:</span> <span class="detail-value">Aug 18, 2025 - 3:20 PM</span></div>
                                    <div><span class="detail-label">Result:</span> <span class="detail-value">✅ Pass - Frequency accuracy verified</span></div>
                                    <div><span class="detail-label">Duration:</span> <span class="detail-value">45 minutes</span></div>
                                    <div><span class="detail-label">Certificate:</span> <span class="detail-value">Generated & Filed</span></div>
                                </div>
                                <div style="font-size: 0.85rem; color: #666;">
                                    Before: 4 measurements • After: 4 measurements • Certificate issued
                                </div>
                            </div>

                            <!-- Calibration 5 - Synced -->
                            <div style="background: #f8f9fa; padding: 1rem; border-radius: 6px; margin-bottom: 0.8rem; border-left: 4px solid #27ae60;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                    <strong>OSC-003 - Tektronix MSO64</strong>
                                    <span style="background: #d4edda; color: #155724; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">✅ Synced</span>
                                </div>
                                <div class="card-details" style="margin-bottom: 0.5rem;">
                                    <div><span class="detail-label">Completed:</span> <span class="detail-value">Aug 17, 2025 - 1:45 PM</span></div>
                                    <div><span class="detail-label">Result:</span> <span class="detail-value">✅ Pass - All channels calibrated</span></div>
                                    <div><span class="detail-label">Duration:</span> <span class="detail-value">1.8 hours</span></div>
                                    <div><span class="detail-label">Certificate:</span> <span class="detail-value">Generated & Filed</span></div>
                                </div>
                                <div style="font-size: 0.85rem; color: #666;">
                                    Before: 12 measurements • After: 12 measurements • Complex calibration
                                </div>
                            </div>

                            <!-- Calibration 6 - Synced -->
                            <div style="background: #f8f9fa; padding: 1rem; border-radius: 6px; margin-bottom: 0.8rem; border-left: 4px solid #27ae60;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                    <strong>PRES-004 - Fluke 718</strong>
                                    <span style="background: #d4edda; color: #155724; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">✅ Synced</span>
                                </div>
                                <div class="card-details" style="margin-bottom: 0.5rem;">
                                    <div><span class="detail-label">Completed:</span> <span class="detail-value">Aug 16, 2025 - 10:15 AM</span></div>
                                    <div><span class="detail-label">Result:</span> <span class="detail-value">✅ Pass - Pressure ranges verified</span></div>
                                    <div><span class="detail-label">Duration:</span> <span class="detail-value">35 minutes</span></div>
                                    <div><span class="detail-label">Certificate:</span> <span class="detail-value">Generated & Filed</span></div>
                                </div>
                                <div style="font-size: 0.85rem; color: #666;">
                                    Before: 6 measurements • After: 6 measurements • Standard calibration
                                </div>
                            </div>
                        </div>

                        <div class="card-actions" style="margin-top: 1rem;">
                            <button class="btn btn-primary" onclick="document.getElementById('syncPopupOverlay').classList.remove('hidden'); document.getElementById('syncPopup').classList.remove('hidden');">Sync Pending (3)</button>
                            <button class="btn btn-secondary" onclick="viewAllCalibrations()">View All History</button>
                        </div>
                    </div>

                    <!-- Export Options -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">📤 Data Export Options</div>
                            <div class="priority-badge priority-low">Multiple Formats</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Spreadsheet:</span> <span class="detail-value">Excel (.xlsx), CSV, Google Sheets</span></div>
                            <div><span class="detail-label">Reports:</span> <span class="detail-value">PDF, Word (.docx)</span></div>
                            <div><span class="detail-label">Data Exchange:</span> <span class="detail-value">JSON, XML, LIMS format</span></div>
                            <div><span class="detail-label">Compliance:</span> <span class="detail-value">21 CFR Part 11, ISO 17025</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary" onclick="showExportOptions()">Choose Export Format</button>
                            <button class="btn btn-secondary" onclick="scheduleExports()">Schedule Auto-Export</button>
                        </div>
                    </div>
                </div>

                <!-- Reports & Analytics Tab -->
                <div id="reporting" class="tab-content">
                    <h2 class="section-title">📊 Reports & Analytics</h2>
                    
                    <!-- Performance Metrics Cards -->
                    <div class="quick-actions">
                        <div class="quick-action" style="cursor: default; background: linear-gradient(135deg, #27ae60 0%, #229954 100%);">
                            <strong>95%</strong><br>
                            Success Rate
                        </div>
                        <div class="quick-action" style="cursor: default; background: linear-gradient(135deg, #8e44ad 0%, #7d3c98 100%);">
                            <strong>47 min</strong><br>
                            Avg Duration
                        </div>
                    </div>

                    <!-- Weekly Summary Report -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">📈 Weekly Performance Summary</div>
                            <div class="priority-badge priority-low">Aug 12-19, 2025</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Completed:</span> <span class="detail-value">7 calibrations</span></div>
                            <div><span class="detail-label">Pass Rate:</span> <span class="detail-value">100%</span></div>
                            <div><span class="detail-label">Avg Duration:</span> <span class="detail-value">52 minutes</span></div>
                            <div><span class="detail-label">Efficiency:</span> <span class="detail-value">+15% vs last week</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary">View Full Report</button>
                            <button class="btn btn-secondary">Export PDF</button>
                        </div>
                    </div>

                    <!-- Performance Trends & Analytics -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">📊 Performance Trends & Analytics</div>
                            <div class="priority-badge priority-medium">Last 30 Days</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Total Calibrations:</span> <span class="detail-value">28 completed</span></div>
                            <div><span class="detail-label">Efficiency Trend:</span> <span class="detail-value">+12% improvement</span></div>
                            <div><span class="detail-label">Quality Score:</span> <span class="detail-value">9.6/10</span></div>
                            <div><span class="detail-label">Recommendations:</span> <span class="detail-value">2 available</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary">View Analysis</button>
                            <button class="btn btn-secondary">Get Recommendations</button>
                        </div>
                    </div>

                    <!-- Instrument Performance Analysis -->
                    <div class="calibration-card">
                        <div class="card-header">
                            <div class="instrument-id">🔧 Instrument Performance Analysis</div>
                            <div class="priority-badge priority-medium">Attention Needed</div>
                        </div>
                        <div class="card-details">
                            <div><span class="detail-label">Frequent Adjustments:</span> <span class="detail-value">DVM-001, OSC-003</span></div>
                            <div><span class="detail-label">Longest Duration:</span> <span class="detail-value">TEMP-002 (1.2 hrs)</span></div>
                            <div><span class="detail-label">Best Performance:</span> <span class="detail-value">PWR series (15 min avg)</span></div>
                            <div><span class="detail-label">Drift Patterns:</span> <span class="detail-value">3 instruments trending</span></div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-primary">Detailed Analysis</button>
                            <button class="btn btn-secondary">Schedule Maintenance</button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    </div>

    <!-- Simple Sync Success Popup -->
    <div id="syncPopupOverlay" class="sync-popup-overlay hidden"></div>
    <div id="syncPopup" class="sync-popup hidden">
        <div class="sync-popup-icon">✅</div>
        <div class="sync-popup-title">Pending Records Successfully Synced</div>
        <div class="sync-popup-message">3 calibration records have been uploaded to the server</div>
        <button class="sync-popup-close" onclick="document.getElementById('syncPopupOverlay').classList.add('hidden'); document.getElementById('syncPopup').classList.add('hidden');">OK</button>
    </div>

    <!-- E-Signature Modal -->
    <div id="signatureModal" class="signature-modal hidden">
        <div class="signature-content">
            <div class="signature-header">
                <div class="signature-title">📝 Electronic Signature Required</div>
                <div class="signature-subtitle">Review calibration data and provide electronic signature</div>
            </div>
            
            <!-- Data Review Section -->
            <div class="review-section">
                <div class="review-title">📋 Calibration Summary</div>
                <div class="review-grid">
                    <span class="review-label">Instrument:</span>
                    <span class="review-value" id="reviewInstrument">DVM-001 - Fluke 8846A</span>
                    
                    <span class="review-label">Serial Number:</span>
                    <span class="review-value">12345678</span>
                    
                    <span class="review-label">Test Report:</span>
                    <span class="review-value">TR-2025-0819-001</span>
                    
                    <span class="review-label">Calibration Date:</span>
                    <span class="review-value">Aug 20, 2025</span>
                </div>
            </div>
            
            <div class="review-section">
                <div class="review-title">📊 Results Summary</div>
                <div class="review-grid">
                    <span class="review-label">Before Data:</span>
                    <span class="review-value status-pass">✅ Completed (2 measurements)</span>
                    
                    <span class="review-label">After Data:</span>
                    <span class="review-value status-pass">✅ Completed (3 measurements)</span>
                    
                    <span class="review-label">Tolerance Check:</span>
                    <span class="review-value status-pass">✅ All points in tolerance</span>
                    
                    <span class="review-label">Standards Used:</span>
                    <span class="review-value">Fluke 5520A (REF-001)</span>
                    
                    <span class="review-label">Environmental:</span>
                    <span class="review-value">23.2°C / 48% → 23.4°C / 47%</span>
                    
                    <span class="review-label">Status:</span>
                    <span class="review-value status-pending">⏳ Pending QC Review</span>
                </div>
            </div>
            
            <!-- E-Signature Form -->
            <div class="signature-form">
                <div class="signature-form-title">
                    🔐 Electronic Signature (21 CFR Part 11 Compliant)
                </div>
                
                <div class="signature-input-group">
                    <label class="signature-label">Full Name:</label>
                    <input type="text" class="signature-input" id="signerName" value="John Smith" readonly>
                </div>
                
                <div class="signature-input-group">
                    <label class="signature-label">Employee ID:</label>
                    <input type="text" class="signature-input" id="employeeId" placeholder="Enter your employee ID" required>
                </div>
                
                <div class="signature-input-group">
                    <label class="signature-label">Password:</label>
                    <div class="signature-password">
                        <input type="password" class="signature-input" id="signerPassword" placeholder="Enter your password for verification" required>
                        <button type="button" class="password-toggle" onclick="togglePassword()">👁️</button>
                    </div>
                </div>
                
                <div class="signature-input-group">
                    <label class="signature-label">Signature Meaning:</label>
                    <select class="signature-input" id="signatureMeaning" required>
                        <option value="">Select signature meaning...</option>
                        <option value="performed">I performed this calibration</option>
                        <option value="reviewed">I reviewed this calibration data</option>
                        <option value="approved">I approve this calibration</option>
                        <option value="witnessed">I witnessed this calibration</option>
                    </select>
                </div>
            </div>
            
            <!-- Compliance Notice -->
            <div class="compliance-notice">
                <div class="compliance-title">📜 Regulatory Compliance Notice</div>
                <div class="compliance-text">
                    By providing your electronic signature, you certify that:
                    <br>• This calibration was performed in accordance with established procedures
                    <br>• All data entered is accurate and complete
                    <br>• You are authorized to sign this record per 21 CFR Part 11
                    <br>• This signature has the same legal effect as a handwritten signature
                </div>
            </div>
            
            <div class="signature-actions">
                <button class="btn btn-danger" onclick="cancelSignature()">❌ Cancel</button>
                <button class="btn btn-success" onclick="confirmSignature()" id="confirmSignBtn" disabled>
                    ✅ Sign & Submit Calibration
                </button>
            </div>
        </div>
    </div>

    <!-- Asset Details Modal -->
    <div id="assetModal" class="modal-overlay hidden" onclick="closeModal(event)">
        <div class="modal-content" onclick="event.stopPropagation()">
            <div class="modal-header">
                <div class="modal-title" id="modalTitle">Asset Details</div>
                <button class="modal-close" onclick="closeModal()">×</button>
            </div>
            
            <div class="modal-section">
                <div class="modal-section-title">📋 Basic Information</div>
                <div class="modal-detail-grid">
                    <span class="modal-detail-label">Manufacturer:</span>
                    <span class="modal-detail-value" id="modalManufacturer">-</span>
                    
                    <span class="modal-detail-label">Model:</span>
                    <span class="modal-detail-value" id="modalModel">-</span>
                    
                    <span class="modal-detail-label">Serial Number:</span>
                    <span class="modal-detail-value" id="modalSerial">-</span>
                    
                    <span class="modal-detail-label">Location:</span>
                    <span class="modal-detail-value" id="modalLocation">-</span>
                    
                    <span class="modal-detail-label">Status:</span>
                    <span class="modal-detail-value">
                        <span class="status-indicator" id="modalStatus">Active</span>
                    </span>
                </div>
                
                <div style="margin-top: 1rem;">
                    <button class="btn btn-primary" onclick="viewTemplatedProcedure()" id="viewProcedureBtn">
                        📋 View Templated Procedure
                    </button>
                </div>
            </div>
            
            <div class="modal-section">
                <div class="modal-section-title">📅 Calibration Schedule</div>
                <div class="modal-detail-grid">
                    <span class="modal-detail-label">Last Calibration:</span>
                    <span class="modal-detail-value" id="modalLastCal">-</span>
                    
                    <span class="modal-detail-label">Due Date:</span>
                    <span class="modal-detail-value" id="modalDueDate">-</span>
                    
                    <span class="modal-detail-label">Interval:</span>
                    <span class="modal-detail-value" id="modalInterval">Annual</span>
                    
                    <span class="modal-detail-label">Procedure:</span>
                    <span class="modal-detail-value" id="modalProcedure">-</span>
                </div>
            </div>
            
            <div class="modal-section">
                <div class="modal-section-title">📊 Calibration History</div>
                <div class="calibration-history" id="modalHistory">
                    <!-- History items will be populated here -->
                </div>
            </div>
        </div>
    </div>

    <script>
        // Global variables
        let currentAsset = '';

        // Tab functionality
        function showTab(tabName) {
            console.log('Switching to tab:', tabName);
            
            // Hide all tab contents
            const tabs = document.querySelectorAll('.tab-content');
            tabs.forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Remove active class from all nav tabs
            const navTabs = document.querySelectorAll('.nav-tab');
            navTabs.forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Show selected tab content
            const targetTab = document.getElementById(tabName);
            if (targetTab) {
                targetTab.classList.add('active');
            }
            
            // Add active class to clicked nav tab
            const activeNavTab = document.querySelector(`[onclick*="${tabName}"]`);
            if (activeNavTab) {
                activeNavTab.classList.add('active');
            }
        }

        // Start calibration function
        function startCalibration(assetId) {
            console.log('Starting calibration for:', assetId);
            currentAsset = assetId;
            
            // Update the instrument field
            const instrumentField = document.getElementById('instrumentBeingCal');
            if (instrumentField) {
                instrumentField.value = assetId;
            }
            
            // Update instrument type based on asset
            const typeField = document.getElementById('instrumentType');
            if (typeField) {
                if (assetId.includes('DVM')) {
                    typeField.textContent = 'DIGITAL MULTIMETER';
                } else if (assetId.includes('OSC')) {
                    typeField.textContent = 'OSCILLOSCOPE';
                } else if (assetId.includes('PWR')) {
                    typeField.textContent = 'POWER SUPPLY';
                } else {
                    typeField.textContent = 'CALIBRATION INSTRUMENT';
                }
            }
            
            // Switch to calibrations tab
            showTab('calibrations');
        }

        // Barcode scan simulation
        function simulateBarcodeScan() {
            alert('📱 Camera opened for barcode/QR scanning...\n\nScanned: DVM-001');
            showTab('assets');
            setTimeout(() => {
                selectAsset('DVM-001');
            }, 100);
        }

        // Simulate barcode scanning from dashboard
        function simulateBarcodeScan() {
            alert('📱 Camera opened for barcode/QR scanning...\n\nScanned: DVM-001');
            showTab('assets');
            selectAsset('DVM-001');
        }
        function handleSearch(value) {
            console.log('Searching for:', value);
            const suggestions = document.getElementById('searchSuggestions');
            const assetDetails = document.getElementById('assetDetails');
            
            if (value.length > 0) {
                suggestions.classList.remove('hidden');
                assetDetails.classList.add('hidden');
            } else {
                suggestions.classList.add('hidden');
                assetDetails.classList.add('hidden');
            }
        }

        // Select asset from search
        function selectAsset(assetId) {
            console.log('Selecting asset:', assetId);
            
            const assetData = {
                'DVM-001': {
                    id: 'DVM-001 - Fluke 8846A',
                    serial: '12345678',
                    location: 'Lab A - Bench 3',
                    dueDate: 'Aug 15, 2025',
                    lastCal: 'Aug 15, 2024',
                    status: 'Overdue'
                },
                'OSC-003': {
                    id: 'OSC-003 - Tektronix MSO64',
                    serial: 'TEK987654',
                    location: 'Lab B - Station 1',
                    dueDate: 'Aug 22, 2025',
                    lastCal: 'Aug 22, 2024',
                    status: 'Due Soon'
                }
            };

            const asset = assetData[assetId];
            if (asset) {
                document.getElementById('selectedAssetId').textContent = asset.id;
                document.getElementById('selectedSerial').textContent = asset.serial;
                document.getElementById('selectedLocation').textContent = asset.location;
                document.getElementById('selectedDueDate').textContent = asset.dueDate;
                document.getElementById('selectedLastCal').textContent = asset.lastCal;
                
                const statusBadge = document.getElementById('selectedAssetStatus');
                statusBadge.textContent = asset.status;
                statusBadge.className = asset.status === 'Overdue' ? 'priority-badge priority-high' : 'priority-badge priority-medium';
                
                document.getElementById('assetDetails').classList.remove('hidden');
                document.getElementById('searchSuggestions').classList.add('hidden');
                
                currentAsset = asset.id;
            }
        }

        // Start calibration from search
        function startCalibrationFromSearch() {
            if (currentAsset) {
                startCalibration(currentAsset);
            } else {
                alert('Please select an asset first');
            }
        }

        // Calculate deviation in calibration table
        function calculateDeviation(input, rowIndex) {
            console.log('Calculating deviation for row:', rowIndex);
            
            const row = input.closest('tr');
            const nominalInput = row.children[1].querySelector('input');
            const readingInput = input;
            const deviationInput = row.children[4].querySelector('input');
            
            const nominal = parseFloat(nominalInput.value) || 0;
            const reading = parseFloat(readingInput.value) || 0;
            const deviation = reading - nominal;
            
            deviationInput.value = deviation.toFixed(1);
            
            // Color code based on tolerance
            if (Math.abs(deviation) <= 0.5) {
                deviationInput.style.backgroundColor = '#d4edda';
                deviationInput.style.color = '#155724';
            } else {
                deviationInput.style.backgroundColor = '#f8d7da';
                deviationInput.style.color = '#721c24';
            }
        }

        // Form action functions
        function saveAsDraft() {
            alert('📝 Calibration saved as draft!\n\nYou can continue this calibration later from your dashboard.');
        }

        function submitForReview() {
            alert('📤 Calibration submitted for review!\n\nThis will be sent to your supervisor for approval.');
        }

        function showAfterData() {
            // Hide before data form and show after data form
            document.getElementById('beforeDataForm').classList.add('hidden');
            document.getElementById('afterDataForm').classList.remove('hidden');
            
            // Copy instrument information
            const beforeInstrument = document.getElementById('instrumentBeingCal').value;
            const beforeType = document.getElementById('instrumentType').textContent;
            
            document.getElementById('instrumentBeingCalAfter').value = beforeInstrument;
            document.getElementById('instrumentTypeAfter').textContent = beforeType;
            
            // Auto-select the same data method that was chosen in before data
            selectAfterDataMethod(currentDataMethod);
        }

        function showBeforeData() {
            // Hide after data form and show before data form
            document.getElementById('afterDataForm').classList.add('hidden');
            document.getElementById('beforeDataForm').classList.remove('hidden');
        }

        function submitForReview() {
            // Show the e-signature modal instead of a simple alert
            document.getElementById('signatureModal').classList.remove('hidden');
            
            // Update the review data with current calibration info
            const currentInstrument = document.getElementById('instrumentBeingCalAfter').value || 
                                    document.getElementById('instrumentBeingCal').value;
            document.getElementById('reviewInstrument').textContent = currentInstrument;
        }

        // E-Signature Modal Functions
        function togglePassword() {
            const passwordInput = document.getElementById('signerPassword');
            const toggleBtn = document.querySelector('.password-toggle');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleBtn.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                toggleBtn.textContent = '👁️';
            }
        }

        function cancelSignature() {
            // Clear form and close modal
            document.getElementById('employeeId').value = '';
            document.getElementById('signerPassword').value = '';
            document.getElementById('signatureMeaning').value = '';
            document.getElementById('signatureModal').classList.add('hidden');
        }

        function confirmSignature() {
            const employeeId = document.getElementById('employeeId').value;
            const password = document.getElementById('signerPassword').value;
            const meaning = document.getElementById('signatureMeaning').value;
            
            // Validate required fields
            if (!employeeId || !password || !meaning) {
                alert('❌ Please complete all required fields for electronic signature.');
                return;
            }
            
            // Simulate signature verification
            if (password.length < 6) {
                alert('❌ Invalid password. Please check your credentials.');
                return;
            }
            
            // Success - submit calibration
            alert(`✅ Electronic Signature Applied Successfully!\n\nCalibration Record Submitted:\n• Signer: John Smith (${employeeId})\n• Meaning: ${meaning}\n• Timestamp: ${new Date().toLocaleString()}\n• Status: Submitted for QC Review\n\nThis record is now locked and cannot be modified.`);
            
            // Clear form and close modal
            cancelSignature();
            
            // Return to dashboard
            showTab('dashboard');
        }

        // Enable/disable submit button based on form completion
        function checkSignatureForm() {
            const employeeId = document.getElementById('employeeId').value;
            const password = document.getElementById('signerPassword').value;
            const meaning = document.getElementById('signatureMeaning').value;
            const submitBtn = document.getElementById('confirmSignBtn');
            
            if (employeeId && password && meaning) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            } else {
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.6';
            }
        }

        // Data entry method selection
        let currentDataMethod = 'manual';
        let afterDataMethod = 'manual';
        let autoCaptureActive = false;
        let afterAutoCaptureActive = false;

        function selectDataMethod(method) {
            currentDataMethod = method;
            
            // Update visual selection for before data
            document.getElementById('manualMethod').classList.remove('selected');
            document.getElementById('connectedMethod').classList.remove('selected');
            document.getElementById('manualRadio').classList.remove('selected');
            document.getElementById('connectedRadio').classList.remove('selected');
            
            if (method === 'manual') {
                document.getElementById('manualMethod').classList.add('selected');
                document.getElementById('manualRadio').classList.add('selected');
                document.getElementById('connectedInfo').classList.add('hidden');
            } else {
                document.getElementById('connectedMethod').classList.add('selected');
                document.getElementById('connectedRadio').classList.add('selected');
                document.getElementById('connectedInfo').classList.remove('hidden');
            }
            
            // Auto-select the same method in after data if it exists
            if (document.getElementById('afterManualMethod')) {
                selectAfterDataMethod(method);
            }
        }

        function selectAfterDataMethod(method) {
            afterDataMethod = method;
            
            // Update visual selection for after data
            document.getElementById('afterManualMethod').classList.remove('selected');
            document.getElementById('afterConnectedMethod').classList.remove('selected');
            document.getElementById('afterManualRadio').classList.remove('selected');
            document.getElementById('afterConnectedRadio').classList.remove('selected');
            
            if (method === 'manual') {
                document.getElementById('afterManualMethod').classList.add('selected');
                document.getElementById('afterManualRadio').classList.add('selected');
                document.getElementById('afterConnectedInfo').classList.add('hidden');
            } else {
                document.getElementById('afterConnectedMethod').classList.add('selected');
                document.getElementById('afterConnectedRadio').classList.add('selected');
                document.getElementById('afterConnectedInfo').classList.remove('hidden');
            }
        }

        function startAutoCapture() {
            const btn = document.getElementById('autoCaptureBtn');
            
            if (!autoCaptureActive) {
                // Start auto-capture
                autoCaptureActive = true;
                btn.textContent = '⏹️ Stop Auto-Capture';
                btn.classList.remove('btn-primary');
                btn.classList.add('auto-capture-active');
                
                alert('📡 Before Data Auto-Capture Started!\n\nListening for data from:\n• Fluke 5520A (USB)\n• Fluke 9142 (Bluetooth)\n• OPC Server (Ethernet)\n\nMeasurements will populate automatically.');
                
                // Simulate auto-populated data after a delay
                setTimeout(() => {
                    populateAutoData('before');
                }, 2000);
                
            } else {
                // Stop auto-capture
                autoCaptureActive = false;
                btn.textContent = '📡 Start Auto-Capture';
                btn.classList.remove('auto-capture-active');
                btn.classList.add('btn-primary');
                
                alert('⏹️ Before Data Auto-Capture Stopped\n\nData capture has been disabled.');
            }
        }

        function startAfterAutoCapture() {
            const btn = document.getElementById('afterAutoCaptureBtn');
            
            if (!afterAutoCaptureActive) {
                // Start auto-capture for after data
                afterAutoCaptureActive = true;
                btn.textContent = '⏹️ Stop Auto-Capture';
                btn.classList.remove('btn-primary');
                btn.classList.add('auto-capture-active');
                
                alert('📡 After Data Auto-Capture Started!\n\nCapturing post-calibration measurements from:\n• Fluke 5520A (USB)\n• Fluke 9142 (Bluetooth)\n• OPC Server (Ethernet)\n\nAfter-adjustment measurements will populate automatically.');
                
                // Simulate auto-populated data after a delay
                setTimeout(() => {
                    populateAutoData('after');
                }, 2000);
                
            } else {
                // Stop auto-capture
                afterAutoCaptureActive = false;
                btn.textContent = '📡 Start Auto-Capture';
                btn.classList.remove('auto-capture-active');
                btn.classList.add('btn-primary');
                
                alert('⏹️ After Data Auto-Capture Stopped\n\nData capture has been disabled.');
            }
        }

        function populateAutoData(dataType = 'before') {
            const isAfter = dataType === 'after';
            const isActive = isAfter ? afterAutoCaptureActive : autoCaptureActive;
            
            if (!isActive) return;
            
            // Get the appropriate form section
            const formSection = isAfter ? document.getElementById('afterDataForm') : document.getElementById('beforeDataForm');
            const tables = formSection.querySelectorAll('.calibration-table tbody');
            
            tables.forEach((tbody, tableIndex) => {
                const rows = tbody.querySelectorAll('tr');
                rows.forEach((row, rowIndex) => {
                    const inputs = row.querySelectorAll('input[type="number"]');
                    
                    // Populate nominal values
                    if (inputs[0] && !inputs[0].value) {
                        inputs[0].value = (25.0 + rowIndex * 25).toFixed(1);
                    }
                    
                    // Populate indicated values (slight variation)
                    if (inputs[1] && !inputs[1].value) {
                        const nominal = parseFloat(inputs[0].value) || 0;
                        inputs[1].value = (nominal + (Math.random() - 0.5) * 0.3).toFixed(1);
                    }
                    
                    // Populate instrument reading (auto-captured)
                    if (inputs[2] && !inputs[2].value) {
                        const nominal = parseFloat(inputs[0].value) || 0;
                        // After data should show improved readings (closer to nominal)
                        const variance = isAfter ? 0.1 : 0.2;
                        const reading = nominal + (Math.random() - 0.5) * variance;
                        inputs[2].value = reading.toFixed(1);
                        
                        // Calculate appropriate deviation index
                        const deviationIndex = isAfter ? (tableIndex * 3 + rowIndex + 3) : (tableIndex * 3 + rowIndex);
                        calculateDeviation(inputs[2], deviationIndex);
                    }
                });
            });
            
            const dataTypeText = isAfter ? 'After Data' : 'Before Data';
            alert(`✅ ${dataTypeText} Auto-Capture Complete!\n\nReceived measurements from:\n• Fluke 5520A: 3 data points\n• Environmental sensors: 2 readings\n• All deviations calculated automatically\n\nReview the populated data before proceeding.`);
        }
        document.addEventListener('DOMContentLoaded', function() {
            // Add input listeners when DOM is ready
            setTimeout(() => {
                const employeeInput = document.getElementById('employeeId');
                const passwordInput = document.getElementById('signerPassword');
                const meaningSelect = document.getElementById('signatureMeaning');
                
                if (employeeInput) employeeInput.addEventListener('input', checkSignatureForm);
                if (passwordInput) passwordInput.addEventListener('input', checkSignatureForm);
                if (meaningSelect) meaningSelect.addEventListener('change', checkSignatureForm);
            }, 100);
        });

        // Tolerance selection function
        function selectTolerance(section, type) {
            console.log('Selecting tolerance:', section, type);
            
            // Get both checkboxes for this section
            const inToleranceBox = document.getElementById(section + 'InTolerance');
            const outToleranceBox = document.getElementById(section + 'OutTolerance');
            
            if (type === 'in') {
                // Select IN TOLERANCE, deselect OUT OF TOLERANCE
                inToleranceBox.classList.add('selected');
                outToleranceBox.classList.remove('selected');
            } else if (type === 'out') {
                // Select OUT OF TOLERANCE, deselect IN TOLERANCE
                outToleranceBox.classList.add('selected');
                inToleranceBox.classList.remove('selected');
            }
        }

        // View details modal function
        function viewDetails(assetId) {
            console.log('Viewing details for:', assetId);
            
            const assetData = {
                'DVM-001': {
                    id: 'DVM-001 - Fluke 8846A',
                    manufacturer: 'Fluke Corporation',
                    model: '8846A Digital Multimeter',
                    serial: '12345678',
                    location: 'Lab A - Bench 3',
                    lastCal: 'Aug 15, 2024',
                    dueDate: 'Aug 15, 2025',
                    procedure: 'DMM-STD-001',
                    interval: 'Annual',
                    status: 'Overdue',
                    statusClass: 'status-overdue',
                    history: [
                        { date: 'Aug 15, 2024', result: 'Pass', technician: 'John Smith', duration: '45 min' },
                        { date: 'Aug 15, 2023', result: 'Pass', technician: 'Sarah Johnson', duration: '52 min' },
                        { date: 'Aug 15, 2022', result: 'Pass (Adjusted)', technician: 'Mike Wilson', duration: '1.2 hrs' },
                        { date: 'Aug 15, 2021', result: 'Pass', technician: 'John Smith', duration: '38 min' }
                    ]
                },
                'OSC-003': {
                    id: 'OSC-003 - Tektronix MSO64',
                    manufacturer: 'Tektronix Inc.',
                    model: 'MSO64 Oscilloscope',
                    serial: 'TEK987654',
                    location: 'Lab B - Station 1',
                    lastCal: 'Aug 22, 2024',
                    dueDate: 'Aug 22, 2025',
                    procedure: 'OSC-STD-002',
                    interval: 'Annual',
                    status: 'Due Soon',
                    statusClass: 'status-due-soon',
                    history: [
                        { date: 'Aug 22, 2024', result: 'Pass', technician: 'Sarah Johnson', duration: '1.8 hrs' },
                        { date: 'Aug 22, 2023', result: 'Pass', technician: 'John Smith', duration: '2.1 hrs' },
                        { date: 'Aug 22, 2022', result: 'Pass', technician: 'Mike Wilson', duration: '1.9 hrs' }
                    ]
                },
                'PWR-007': {
                    id: 'PWR-007 - Keysight E36312A',
                    manufacturer: 'Keysight Technologies',
                    model: 'E36312A Power Supply',
                    serial: 'KEY456789',
                    location: 'Lab A - Bench 5',
                    lastCal: 'Aug 30, 2024',
                    dueDate: 'Aug 30, 2025',
                    procedure: 'PWR-STD-003',
                    interval: 'Annual',
                    status: 'Scheduled',
                    statusClass: 'status-scheduled',
                    history: [
                        { date: 'Aug 30, 2024', result: 'Pass', technician: 'John Smith', duration: '28 min' },
                        { date: 'Aug 30, 2023', result: 'Pass', technician: 'Sarah Johnson', duration: '31 min' },
                        { date: 'Aug 30, 2022', result: 'Pass', technician: 'John Smith', duration: '25 min' }
                    ]
                }
            };

            const asset = assetData[assetId];
            if (asset) {
                // Populate modal with asset data
                document.getElementById('modalTitle').textContent = asset.id;
                document.getElementById('modalManufacturer').textContent = asset.manufacturer;
                document.getElementById('modalModel').textContent = asset.model;
                document.getElementById('modalSerial').textContent = asset.serial;
                document.getElementById('modalLocation').textContent = asset.location;
                document.getElementById('modalLastCal').textContent = asset.lastCal;
                document.getElementById('modalDueDate').textContent = asset.dueDate;
                document.getElementById('modalInterval').textContent = asset.interval;
                document.getElementById('modalProcedure').textContent = asset.procedure;
                
                // Set status with appropriate styling
                const statusElement = document.getElementById('modalStatus');
                statusElement.textContent = asset.status;
                statusElement.className = `status-indicator ${asset.statusClass}`;
                
                // Populate calibration history
                const historyContainer = document.getElementById('modalHistory');
                historyContainer.innerHTML = '';
                
                asset.history.forEach(item => {
                    const historyItem = document.createElement('div');
                    historyItem.className = 'history-item';
                    historyItem.innerHTML = `
                        <div class="history-date">${item.date} - ${item.result}</div>
                        <div class="history-result">Technician: ${item.technician} | Duration: ${item.duration}</div>
                    `;
                    historyContainer.appendChild(historyItem);
                });
                
                // Show modal
                document.getElementById('assetModal').classList.remove('hidden');
            }
        }

        // View details from search
        function viewDetailsFromSearch() {
            if (currentAsset) {
                const assetId = currentAsset.split(' - ')[0];
                viewDetails(assetId);
            } else {
                alert('Please select an asset first');
            }
        }

        // Close modal function
        function closeModal(event) {
            if (!event || event.target === event.currentTarget) {
                document.getElementById('assetModal').classList.add('hidden');
            }
        }

        // View templated procedure function
        function viewTemplatedProcedure() {
            const currentInstrument = document.getElementById('modalTitle').textContent;
            const procedureId = document.getElementById('modalProcedure').textContent;
            
            alert(`📋 Opening Templated Procedure\n\nInstrument: ${currentInstrument}\nProcedure: ${procedureId}\n\nThis would open the step-by-step calibration procedure template for this specific instrument type.`);
        }

        // Report generation functions
        function generateReport() {
            alert('📊 Generating Report...\n\nSelect report type:\n• Daily Summary\n• Weekly Performance\n• Monthly Trends\n• Custom Date Range\n\nReport will be generated in PDF format.');
        }

        function scheduleReport() {
            alert('📅 Schedule Reports\n\nSetup automatic report delivery:\n• Weekly email summaries\n• Monthly performance reports\n• Quarterly analytics\n\nReports can be sent to supervisors and quality managers.');
        }

        // Equipment connection functions
        function scanForDevices(connectionType) {
            const typeNames = {
                'usb': 'USB',
                'bluetooth': 'Bluetooth',
                'ethernet': 'Ethernet/OPC',
                'serial': 'Serial/RS232'
            };
            
            alert(`🔍 Scanning for ${typeNames[connectionType]} devices...\n\nFound devices:\n• Fluke 5520A Multi-Product Calibrator\n• Keysight 34461A Digital Multimeter\n• Fluke 9142 Temperature Reference\n\nClick to connect specific devices.`);
        }

        function testConnections() {
            alert('🔗 Testing all connections...\n\n✅ Fluke 5520A - Response OK (45ms)\n✅ Keysight 34461A - Response OK (23ms)\n✅ Fluke 9142 - Response OK (67ms)\n\nAll devices are responding normally.');
        }

        function refreshDevices() {
            alert('🔄 Refreshing device list...\n\nScanning all connection types:\n• USB ports: 4 scanned\n• Bluetooth: 2 devices found\n• Network: 5 IP addresses\n• Serial: 2 COM ports\n\nDevice list updated!');
        }

        function showAvailableDevices() {
            alert('📡 Available Devices\n\nUSB Devices:\n• Fluke 5520A (COM3)\n• Keysight DMM (COM4)\n\nBluetooth:\n• Fluke 9142 Temperature\n• Omega Thermometer\n\nNetwork (Ethernet/OPC):\n• 192.168.1.45 - Keysight 34461A\n• 192.168.1.46 - Agilent Power Supply\n• 192.168.1.100 - OPC Server');
        }

        function addManualConnection() {
            alert('⚙️ Manual Device Setup\n\nEnter connection details:\n• Device Type: [Dropdown]\n• Connection: USB/Bluetooth/Ethernet\n• Address/Port: [Text field]\n• Baud Rate: [For serial]\n• IP Address: [For network]\n\nThis would open a configuration dialog.');
        }

        function openConnectionSettings() {
            alert('⚙️ Connection Settings\n\nConfiguration options:\n• Auto-detection interval\n• Connection timeout\n• Retry attempts\n• Data capture mode\n• Error handling\n• Communication protocols\n\nAdvanced settings available for IT administrators.');
        }

        function viewConnectionLogs() {
            alert('📋 Connection Logs\n\n[2025-08-20 14:23] USB: Fluke 5520A connected\n[2025-08-20 14:22] Bluetooth: Fluke 9142 paired\n[2025-08-20 14:21] Network: 192.168.1.45 responding\n[2025-08-20 14:20] OPC: Server connection established\n\nFull logs available for troubleshooting.');
        }

        function configureOPC() {
            alert('🏭 OPC Configuration\n\nOPC Server Settings:\n• Server: 192.168.1.100:48400\n• Group refresh rate: 1000ms\n• Tag subscriptions: 12 active\n• Security: Windows Authentication\n\nThis would open the OPC configuration panel.');
        }

        function viewOPCTags() {
            alert('🏷️ OPC Tags\n\nActive Tags:\n• Temperature.PV - 23.4°C\n• Pressure.PV - 14.7 PSI\n• Voltage.Output - 10.000V\n• Current.Measurement - 0.500A\n\nTag browser shows all available OPC items.');
        }

        // Data management functions (updated)
        function syncData() {
            alert('📊 Successfully synced 3 pending records!\n\n✅ DVM-001 calibration uploaded\n✅ TEMP-002 calibration uploaded\n✅ PWR-007 calibration uploaded\n\nAll data now backed up to server.');
        }

        function exportData() {
            alert('📤 Export Data Options\n\nSelect format:\n📊 Excel (.xlsx) - Full datasets with charts\n📋 CSV - Raw data for analysis\n📄 PDF - Professional reports\n🔗 JSON - API integration\n📜 XML - LIMS compatibility\n\nChoose date range and instruments to export.');
        }

        function viewOfflineDetails() {
            alert('📱 Offline Data Details\n\nStorage breakdown:\n• Calibration data: 1.8 MB\n• Photos/attachments: 0.4 MB\n• Environmental logs: 0.1 MB\n\nDevice storage: 2.3 MB used of 50 MB\nSync status: Ready (Wi-Fi connected)');
        }

        function syncSelectedCalibrations() {
            alert('🔄 Syncing Selected Calibrations\n\nUploading 3 calibrations:\n✅ DVM-001 - Uploaded (1.2 MB)\n✅ TEMP-002 - Uploaded (0.8 MB)\n✅ PWR-007 - Uploaded (0.3 MB)\n\nSync completed successfully!\nAll records now available on server.');
        }

        function syncPendingCalibrations() {
            alert('📊 Successfully synced 3 pending records!\n\n✅ DVM-001 calibration uploaded\n✅ TEMP-002 calibration uploaded\n✅ PWR-007 calibration uploaded\n\nAll data now backed up to server.');
        }

        function viewAllCalibrations() {
            alert('📋 All Calibration History\n\nShowing complete calibration history:\n• Last 30 days: 28 calibrations\n• Last 90 days: 84 calibrations\n• This year: 312 calibrations\n\nFilters available:\n• By instrument type\n• By date range\n• By technician\n• By result (Pass/Fail)\n• By procedure type');
        }

        function viewCalibrationDetails() {
            alert('📋 Calibration Details\n\nDVM-001 - Fluke 8846A:\n• 10 measurement points\n• 3 photos attached\n• Environmental conditions logged\n• Deviation analysis complete\n• Status: Pass - all in tolerance\n\nFull measurement data and certificates available.');
        }

        function showExportOptions() {
            alert('📤 Export Format Selection\n\n📊 Spreadsheet Formats:\n• Excel (.xlsx) - Charts & formulas\n• CSV - Universal compatibility\n• Google Sheets - Cloud sharing\n\n📋 Reports:\n• PDF - Professional certificates\n• Word - Editable reports\n\n🔗 Integration:\n• JSON - Modern APIs\n• XML - Legacy systems\n• LIMS - Lab management\n\nSelect instruments and date range...');
        }

        function scheduleExports() {
            alert('📅 Schedule Auto-Export\n\nAutomatic export options:\n• Daily data backup (CSV)\n• Weekly reports (PDF)\n• Monthly summaries (Excel)\n• Real-time API sync (JSON)\n\nConfigure delivery methods:\n• Email attachments\n• Network folder\n• Cloud storage\n• FTP upload');
        }

        // Notification functions
        function toggleNotifications() {
            const dropdown = document.getElementById('notificationDropdown');
            dropdown.classList.toggle('hidden');
        }

        // Close notifications when clicking outside
        document.addEventListener('click', function(event) {
            const bell = document.getElementById('notificationBell');
            const dropdown = document.getElementById('notificationDropdown');
            
            if (!bell.contains(event.target)) {
                dropdown.classList.add('hidden');
            }
        });

        // Initialize the app
        document.addEventListener('DOMContentLoaded', function() {
            console.log('CalibTech Pro initialized');
            
            // Simulate connection status changes
            setInterval(() => {
                const dot = document.getElementById('connectionDot');
                const text = document.getElementById('connectionText');
                
                if (Math.random() < 0.05) {
                    dot.style.background = '#e74c3c';
                    text.textContent = 'Offline';
                } else {
                    dot.style.background = '#27ae60';
                    text.textContent = 'Online';
                }
            }, 5000);
        });
    </script>
</body>
</html>
