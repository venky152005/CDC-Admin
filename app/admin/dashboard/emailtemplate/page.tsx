"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../../../../components/ui/button';
import { Card } from '../../../../components/ui/card';
import { 
  GlobeAltIcon, 
  EnvelopeIcon, 
  LinkIcon,
  PhotoIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';

export default function EmailTemplatePage() {
  const [language, setLanguage] = useState('English');
  const [activeTemplate, setActiveTemplate] = useState('password-reset');
  const [editMode] = useState('visual'); // 'visual' or 'html'
  const [activeTab, setActiveTab] = useState('content'); // 'content', 'settings', 'preview'
  
  // Email template content state
  const [emailSubject, setEmailSubject] = useState('Reset Password Request');
  const [buttonText, setButtonText] = useState('Reset Password');
  const [buttonLink, setButtonLink] = useState('https://example.com/reset-password?token={{resetToken}}');
  const [footerText, setFooterText] = useState('For any queries, write to support@example.com');
  const [editorContent, setEditorContent] = useState('The password reset link expires in 24 hours. If expired, please request a new password reset.');
  
  // Email templates data - wrapped in useMemo to prevent recreation on every render
  const templates = useMemo(() => [
    { 
      id: 'password-reset', 
      name: 'Password Reset',
      subject: 'Reset Password Request',
      buttonText: 'Reset Password',
      buttonLink: 'https://example.com/reset-password?token={{resetToken}}',
      content: 'The password reset link expires in 24 hours. If expired, please request a new password reset.',
      footer: 'For any queries, write to support@example.com',
      headerTitle: 'Change Password Request',
      headerEmoji: '🔒',
      headerText: 'You&apos;ve requested to reset your password. Click the button below to change your password securely.'
    },
    { 
      id: 'registration', 
      name: 'Registration',
      subject: 'Welcome to StackFood - Verify Your Account',
      buttonText: 'Verify Your Account',
      buttonLink: 'https://example.com/verify?token={{verificationToken}}',
      content: 'Thank you for registering with StackFood! To get started, please verify your account by clicking the button below.',
      footer: 'If you did not create an account, please ignore this email.',
      headerTitle: 'Welcome to StackFood',
      headerEmoji: '👋',
      headerText: 'We&apos;re excited to have you on board! Just one more step to get started.'
    },
    { 
      id: 'student-details-submitted', 
      name: 'Student Details Submitted',
      subject: 'Student Details Successfully Submitted',
      buttonText: 'View Your Application',
      buttonLink: 'https://example.com/student/application/{{applicationId}}',
      content: 'Your student details have been successfully submitted to our system. Our team will review your information and you will be notified once the verification process is complete. You can check the status of your application by clicking the button below.',
      footer: 'For any queries regarding your application, please contact the placement office.',
      headerTitle: 'Application Submitted Successfully',
      headerEmoji: '✅',
      headerText: 'Thank you for submitting your details. Your information has been received and is being processed.'
    },
    { 
      id: 'welcome', 
      name: 'Welcome Email',
      subject: 'Welcome to StackFood!',
      buttonText: 'Get Started',
      buttonLink: 'https://example.com/dashboard',
      content: 'Your account has been successfully created. Explore our platform and discover all the features available to you.',
      footer: 'For any assistance, our support team is always here to help.',
      headerTitle: 'Welcome to StackFood',
      headerEmoji: '🎉',
      headerText: 'Your account has been created successfully. We&apos;re thrilled to have you join our community!'
    },
    { 
      id: 'verification', 
      name: 'Email Verification',
      subject: 'Verify Your Email Address',
      buttonText: 'Verify Email',
      buttonLink: 'https://example.com/verify-email?token={{verificationToken}}',
      content: 'Please verify your email address to ensure the security of your account and receive important notifications.',
      footer: 'If you did not request this verification, please contact our support team immediately.',
      headerTitle: 'Email Verification',
      headerEmoji: '✉️',
      headerText: 'To complete your account setup, please verify your email address.'
    },
    { 
      id: 'student-details-accepted', 
      name: 'Student Details Accepted',
      subject: 'Your Student Profile Has Been Approved',
      buttonText: 'View Placement Portal',
      buttonLink: 'https://example.com/placement-portal',
      content: 'Congratulations! Your student profile has been reviewed and approved by our team. You can now access the placement portal and view available opportunities. Make sure your resume is up to date before applying to positions.',
      footer: 'For any assistance or queries, please reach out to the placement cell.',
      headerTitle: 'Profile Approved',
      headerEmoji: '🎓',
      headerText: 'We are pleased to inform you that your student profile has been accepted and verified.'
    }
  ], []);
  
  const languages = ['English', 'Tamil', 'Bengali', 'Hindi', 'Spanish'];
  
  
  // Update content based on template selection
  useEffect(() => {
    const template = templates.find(t => t.id === activeTemplate);
    if (template) {
      setEmailSubject(template.subject);
      setButtonText(template.buttonText);
      setButtonLink(template.buttonLink);
      setEditorContent(template.content);
      setFooterText(template.footer);
    }
  }, [activeTemplate, templates]);
  
  // Sample template HTML for demonstration
  const [templateHtml, setTemplateHtml] = useState(`
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
      <!-- Header -->
      <div style="background-color: #f8f9fa; padding: 24px; text-align: center; border-bottom: 1px solid #e0e0e0;">
        <div style="font-size: 24px; margin-bottom: 12px; font-weight: bold; color: #333;">
          Change Password Request
        </div>
        <div style="display: flex; justify-content: center; margin-bottom: 16px;">
          <span style="font-size: 48px;">🔒</span>
        </div>
        <div style="font-size: 16px; color: #555;">
          Hello <span style="font-weight: bold;">{{userName}}</span>,
        </div>
        <div style="font-size: 16px; color: #555; margin-top: 12px;">
          You&apos;ve requested to reset your password. Click the button below to change your password securely.
        </div>
      </div>
    </div>
  `);
  
  // Get current template data
  const getCurrentTemplate = () => {
    return templates.find(t => t.id === activeTemplate) || templates[0];
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-medium text-white">Email Templates</h1>
        <p className="text-sm text-gray-400">Manage and customize email templates</p>
      </div>
      
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column - Template Selection and Editor */}
        <div className="col-span-5">
          <Card className="bg-gray-900/50 border-gray-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-white">Edit Template</h2>
              
              <div className="flex items-center gap-2">
                <GlobeAltIcon className="w-5 h-5 text-gray-400" />
                <select 
                  className="bg-gray-800 text-gray-300 border-gray-700 rounded-md text-sm py-1 px-2"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Template Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">Template Type:</label>
              <div className="grid grid-cols-1 gap-2">
                {templates.map((template) => (
                  <div 
                    key={template.id}
                    className={`flex items-center gap-2 p-2 rounded-md cursor-pointer ${
                      activeTemplate === template.id 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                    onClick={() => setActiveTemplate(template.id)}
                  >
                    <input 
                      type="radio" 
                      checked={activeTemplate === template.id}
                      onChange={() => setActiveTemplate(template.id)}
                      className="accent-purple-500"
                    />
                    <EnvelopeIcon className="w-4 h-4" />
                    <span>{template.name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Tabs */}
            <div className="mb-4 border-b border-gray-800">
              <div className="flex">
                <button
                  className={`px-4 py-2 text-sm font-medium ${
                    activeTab === 'content' 
                      ? 'text-purple-500 border-b-2 border-purple-500' 
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                  onClick={() => setActiveTab('content')}
                >
                  Content
                </button>
                <button
                  className={`px-4 py-2 text-sm font-medium ${
                    activeTab === 'settings' 
                      ? 'text-purple-500 border-b-2 border-purple-500' 
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                  onClick={() => setActiveTab('settings')}
                >
                  Settings
                </button>
                <button
                  className={`px-4 py-2 text-sm font-medium ${
                    activeTab === 'preview' 
                      ? 'text-purple-500 border-b-2 border-purple-500' 
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                  onClick={() => setActiveTab('preview')}
                >
                  Preview
                </button>
              </div>
            </div>
            
            {/* Content Tab */}
            {activeTab === 'content' && (
              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email Subject</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    placeholder="Enter email subject"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Main Text/Description</label>
                  
                  {/* Rich Text Editor Toolbar */}
                  <div className="bg-gray-800 border border-gray-700 border-b-0 rounded-t-md p-2">
                    <div className="flex flex-wrap items-center gap-1">
                      {/* Text Formatting */}
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M6 4h8M10 4v16M14 12h4M14 16h4" />
                        </svg>
                      </button>
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M10 4h4M12 4v16M6 20h12" />
                        </svg>
                      </button>
                      
                      <div className="h-4 border-r border-gray-600 mx-1"></div>
                      
                      {/* Text Style */}
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 11h13v2H8zM4.5 8.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm0 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                      </button>
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 7h13v2H8zm0 4h13v2H8zm0 4h13v2H8zM4.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm0 4a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm0 4a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                      </button>
                      
                      <div className="h-4 border-r border-gray-600 mx-1"></div>
                      
                      {/* Text Alignment */}
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
                        </svg>
                      </button>
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 6h16v2H4zm2 5h12v2H6zm2 5h8v2h-8z" />
                        </svg>
                      </button>
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
                        </svg>
                      </button>
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <svg className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 6h16v2H4zm3 5h10v2H7zm3 5h4v2h-4z" />
                        </svg>
                      </button>
                      
                      <div className="h-4 border-r border-gray-600 mx-1"></div>
                      
                      {/* Insert */}
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <LinkIcon className="w-4 h-4 text-gray-300" />
                      </button>
                      <button className="p-1 hover:bg-gray-700 rounded">
                        <PhotoIcon className="w-4 h-4 text-gray-300" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Editor Content */}
                  <div 
                    className="bg-white border border-gray-700 rounded-b-md p-3 min-h-[150px] text-black"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => setEditorContent(e.currentTarget.textContent || '')}
                  >
                    {editorContent}
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Button Text</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Button Link</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-500"
                      value={buttonLink}
                      onChange={(e) => setButtonLink(e.target.value)}
                    />
                    <button 
                      className="bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-300 hover:bg-gray-700"
                      onClick={() => {
                        // Copy to clipboard
                        navigator.clipboard.writeText(buttonLink);
                      }}
                    >
                      <DocumentDuplicateIcon className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Use <span className="text-gray-300">{'{{resetToken}}'}</span> as a placeholder for the reset token.
                  </p>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Footer Text</label>
                  <textarea 
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    rows={3}
                    value={footerText}
                    onChange={(e) => setFooterText(e.target.value)}
                  ></textarea>
                </div>
              </div>
            )}
            
            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email Sender</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    defaultValue="noreply@example.com"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Reply-To Email</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    defaultValue="support@example.com"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email Options</label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input type="checkbox" id="primaryEmail" className="mr-2" defaultChecked />
                      <label htmlFor="primaryEmail" className="text-gray-300 text-sm">Primary Email</label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="optionalEmail" className="mr-2" />
                      <label htmlFor="optionalEmail" className="text-gray-300 text-sm">Optional Email</label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="confirmationEmail" className="mr-2" />
                      <label htmlFor="confirmationEmail" className="text-gray-300 text-sm">Confirmation Email</label>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Social Media Links</label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input type="checkbox" id="facebook" className="mr-2" defaultChecked />
                      <label htmlFor="facebook" className="text-gray-300 text-sm">Facebook</label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="instagram" className="mr-2" defaultChecked />
                      <label htmlFor="instagram" className="text-gray-300 text-sm">Instagram</label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="twitter" className="mr-2" defaultChecked />
                      <label htmlFor="twitter" className="text-gray-300 text-sm">Twitter</label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="linkedin" className="mr-2" defaultChecked />
                      <label htmlFor="linkedin" className="text-gray-300 text-sm">LinkedIn</label>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Preview Tab - Mobile Preview */}
            {activeTab === 'preview' && (
              <div className="flex justify-center">
                <div className="w-64 border-4 border-gray-700 rounded-3xl p-2 bg-white">
                  <div className="h-6 bg-gray-200 rounded-t-xl flex items-center justify-center">
                    <div className="w-16 h-1.5 bg-gray-400 rounded-full"></div>
                  </div>
                  <div className="bg-white h-96 overflow-y-auto p-2 text-xs text-black">
                    <div style={{ fontFamily: 'Arial, sans-serif' }}>
                      <div style={{ padding: '12px', textAlign: 'center', backgroundColor: '#f8f9fa', borderBottom: '1px solid #e0e0e0' }}>
                        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
                          {getCurrentTemplate().headerTitle}
                        </div>
                        <div style={{ fontSize: '20px', marginBottom: '8px' }}>
                          {getCurrentTemplate().headerEmoji}
                        </div>
                        <div style={{ fontSize: '12px' }}>
                          Hello <b>User</b>,
                        </div>
                        <div style={{ fontSize: '12px', marginTop: '8px' }}>
                          {getCurrentTemplate().headerText}
                        </div>
                      </div>
                      
                      <div style={{ padding: '16px 12px', textAlign: 'center' }}>
                        <div style={{ marginBottom: '24px', fontSize: '16px', color: '#555' }}>
                          {editorContent}
                        </div>
                        <a href={buttonLink} style={{ 
                          backgroundColor: '#7C3AED', 
                          color: 'white', 
                          padding: '8px 12px', 
                          borderRadius: '4px', 
                          textDecoration: 'none', 
                          fontWeight: 'bold',
                          display: 'inline-block',
                          fontSize: '12px'
                        }}>
                          {buttonText}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded-b-xl flex justify-center items-center">
                    <div className="w-8 h-8 border-2 border-gray-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white">
                Reset
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                Save Template
              </Button>
            </div>
          </Card>
        </div>
        
        {/* Right Column - Email Preview */}
        <div className="col-span-7">
          <Card className="bg-gray-900/50 border-gray-800 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-medium text-white">
                {emailSubject}
              </h2>
              
              <div className="flex gap-2">
                <button className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded">
                  Desktop
                </button>
                <button className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded">
                  Mobile
                </button>
              </div>
            </div>
            
            {editMode === 'html' ? (
              <div className="border border-gray-800 rounded-lg overflow-hidden bg-gray-800 p-4">
                <textarea
                  className="w-full h-[500px] bg-gray-800 text-gray-200 font-mono text-sm p-2 focus:outline-none"
                  value={templateHtml}
                  onChange={(e) => setTemplateHtml(e.target.value)}
                ></textarea>
              </div>
            ) : (
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <div className="max-w-2xl mx-auto bg-white p-6">
                  <div className="email-container" style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden' }}>
                    {/* Header */}
                    <div style={{ backgroundColor: '#f8f9fa', padding: '24px', textAlign: 'center', borderBottom: '1px solid #e0e0e0' }}>
                      <div style={{ fontSize: '24px', marginBottom: '12px', fontWeight: 'bold', color: '#333' }}>
                        {getCurrentTemplate().headerTitle}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                        <span style={{ fontSize: '48px' }}>{getCurrentTemplate().headerEmoji}</span>
                      </div>
                      <div style={{ fontSize: '16px', color: '#555' }}>
                        Hello <span style={{ fontWeight: 'bold' }}>{'{{userName}}'}</span>,
                      </div>
                      <div style={{ fontSize: '16px', color: '#555', marginTop: '12px' }}>
                        {getCurrentTemplate().headerText}
                      </div>
                    </div>
                    
                    {/* Body */}
                    <div style={{ padding: '32px 24px', textAlign: 'center' }}>
                      <div style={{ marginBottom: '24px', fontSize: '16px', color: '#555' }}>
                        {editorContent}
                      </div>
                      
                      <a href={buttonLink} style={{ 
                        backgroundColor: '#7C3AED', 
                        color: 'white', 
                        padding: '12px 24px', 
                        borderRadius: '4px', 
                        textDecoration: 'none', 
                        fontWeight: 'bold',
                        display: 'inline-block',
                        fontSize: '16px'
                      }}>
                        {buttonText}
                      </a>
                      
                      <div style={{ marginTop: '24px', fontSize: '14px', color: '#666' }}>
                        If you didn&apos;t request this, please ignore this email or contact support if you have questions.
                      </div>
                    </div>
                    
                    {/* Footer */}
                    <div style={{ backgroundColor: '#f8f9fa', padding: '24px', borderTop: '1px solid #e0e0e0' }}>
                      <div style={{ textAlign: 'center', marginBottom: '16px', fontSize: '14px', color: '#666' }}>
                        {footerText}
                      </div>
                      
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
                        <a href="#" style={{ color: '#7C3AED', textDecoration: 'none', fontSize: '14px' }}>Privacy Policy</a>
                        <a href="#" style={{ color: '#7C3AED', textDecoration: 'none', fontSize: '14px' }}>Refund Policy</a>
                        <a href="#" style={{ color: '#7C3AED', textDecoration: 'none', fontSize: '14px' }}>Cancellation Policy</a>
                        <a href="#" style={{ color: '#7C3AED', textDecoration: 'none', fontSize: '14px' }}>Terms & Conditions</a>
                      </div>
                      
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
                        <a href="#" style={{ color: '#7C3AED', fontSize: '20px', textDecoration: 'none' }}>
                          <span>📘</span> {/* Facebook */}
                        </a>
                        <a href="#" style={{ color: '#7C3AED', fontSize: '20px', textDecoration: 'none' }}>
                          <span>📷</span> {/* Instagram */}
                        </a>
                        <a href="#" style={{ color: '#7C3AED', fontSize: '20px', textDecoration: 'none' }}>
                          <span>📺</span> {/* YouTube */}
                        </a>
                        <a href="#" style={{ color: '#7C3AED', fontSize: '20px', textDecoration: 'none' }}>
                          <span>💼</span> {/* LinkedIn */}
                        </a>
                      </div>
                      
                      <div style={{ textAlign: 'center', fontSize: '14px', color: '#666' }}>
                        © {'{{year}}'} StackFood. All rights reserved.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
