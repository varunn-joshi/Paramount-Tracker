import React, { useState } from 'react';
import { Download, Plus, X, MessageCircle, Send } from 'lucide-react';

export default function ParamountTracker() {
  const [activeTab, setActiveTab] = useState('attendance');
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Akhilesh', dept: 'HR', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '0%', comments: [] },
    { id: 2, name: 'Satinder Singh', dept: 'Purchase', s1: 'Leave', s2: 'Yes', s3: 'No', s4: 'No', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '60%', comments: [] },
    { id: 3, name: 'Kiran Kumar', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'No', attendance: '100%', comments: [] },
    { id: 4, name: 'Raghvendra Singh', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'No', s4: 'No', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '80%', comments: [] },
    { id: 5, name: 'Adarsh Kumar', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'No', s6: 'No', s7: 'Yes', attendance: '80%', comments: [] },
    { id: 6, name: 'Ravi Sharma', dept: 'HR', s1: 'Out of town', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '80%', comments: [] },
    { id: 7, name: 'Aruji Singh', dept: 'HR', s1: 'No', s2: 'No', s3: 'No', s4: 'No', s5: 'No', s6: 'No', s7: 'No', attendance: '0%', comments: [] },
    { id: 8, name: 'Ashish Bansal', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 9, name: 'Karishma', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 10, name: 'Shakughan Kumar', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 11, name: 'Paravti Pal', dept: 'Purchase', s1: 'Leave', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'No', s6: 'No', s7: 'No', attendance: '40%', comments: [] },
    { id: 12, name: 'Viral Sharya', dept: 'IT', s1: 'Yes', s2: 'No', s3: 'Yes', s4: 'No', s5: 'No', s6: 'No', s7: 'No', attendance: '40%', comments: [] },
    { id: 13, name: 'AKANKSHA SINGH', dept: 'HR', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 14, name: 'Ranjana Bhat', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'No', s5: 'No', s6: 'No', s7: 'Yes', attendance: '40%', comments: [] },
    { id: 15, name: 'Megha Singh', dept: 'HR', s1: 'Yes', s2: 'Yes', s3: 'No', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 16, name: 'Nishant Chorasia', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 17, name: 'Manoj Parabani', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '80%', comments: [] },
    { id: 18, name: 'Tannu Goel', dept: 'HR', s1: 'Yes', s2: 'Yes', s3: 'No', s4: 'No', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '80%', comments: [] },
    { id: 19, name: 'Sanjay Jain', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 20, name: 'Satyam Agarwal', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 21, name: 'Shalu Sugal', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'No', s4: 'No', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '83%', comments: [] },
    { id: 22, name: 'Harjit Kaur', dept: 'HR', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 23, name: 'Siyanand Das', dept: 'IT', s1: 'Yes', s2: 'No', s3: 'Yes', s4: 'No', s5: 'No', s6: 'No', s7: 'No', attendance: '33%', comments: [] },
    { id: 24, name: 'Anuraj Sharma', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'No', s5: 'No', s6: 'No', s7: 'Yes', attendance: '67%', comments: [] },
    { id: 25, name: 'Sunder Barela', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'No', s4: 'No', s5: 'No', s6: 'No', s7: 'Yes', attendance: '50%', comments: [] },
    { id: 26, name: 'Rashid Sharma', dept: 'HR', s1: 'Yes', s2: 'On Leave', s3: 'On Leave', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '33%', comments: [] },
    { id: 27, name: 'Manpreet Kaur', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 28, name: 'Anoj Kumar', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 29, name: 'Surjeet', dept: 'HR', s1: 'Yes', s2: 'Yes', s3: 'No', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 30, name: 'Ballam Jouni', dept: 'Purchase', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'No', s6: 'No', s7: 'Yes', attendance: '83%', comments: [] },
    { id: 31, name: 'Avina Jaguanath', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'No', s6: 'No', s7: 'Yes', attendance: '67%', comments: [] },
    { id: 32, name: 'Rishee Jolie Sunday', dept: 'HR', s1: 'Yes', s2: 'No', s3: 'Yes', s4: 'Yes', s5: 'No', s6: 'No', s7: 'Yes', attendance: '67%', comments: [] },
    { id: 33, name: 'Malsin Saini', dept: 'Purchase', s1: 'He is in the', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '33%', comments: [] },
    { id: 34, name: 'Guru Dayal', dept: 'IT', s1: 'plant', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 35, name: 'Shubham Singh', dept: 'HR', s1: 'Yes', s2: 'Yes', s3: 'Yes', s4: 'Yes', s5: 'Yes', s6: 'Yes', s7: 'Yes', attendance: '100%', comments: [] },
    { id: 36, name: 'Anurag Thakur', dept: 'Purchase', s1: 'Yes', s2: 'No, On Site', s3: 'No', s4: 'No', s5: 'No', s6: 'No', s7: 'Yes', attendance: '33%', comments: [] },
    { id: 37, name: 'Akshay Negi', dept: 'IT', s1: 'Yes', s2: 'Yes', s3: 'No', s4: 'No', s5: 'No', s6: 'No', s7: 'No', attendance: '17%', comments: [] },
  ]);

  const [queries, setQueries] = useState([
    { id: 1, date: '14/04/2026', name: 'Akansha', dept: 'HR', query: 'Want to understand about "Claude Knows"', tool: 'Claude Voices', status: 'Resolved', remarks: '', comments: [] },
    { id: 2, date: '14/04/2026', name: 'Surjeet', dept: 'Purchase', query: 'Prompting', tool: 'Claude', status: 'Resolved', remarks: '', comments: [] },
    { id: 3, date: '14/04/2026', name: 'Harish Bhandhad', dept: 'EPC', query: 'Understanding ATAT', tool: 'Claude', status: 'Resolved', remarks: '', comments: [] },
    { id: 4, date: '15/04/2026', name: 'Shathughan', dept: 'Purchase', query: 'Understanding Sheet + ATAT Application', tool: 'Claude', status: 'Resolved', remarks: '', comments: [] },
    { id: 5, date: '15/04/2026', name: 'Kiran', dept: 'IT', query: 'Reassessment type of Project Management', tool: 'Claude', status: 'Resolved', remarks: '', comments: [] },
    { id: 6, date: '15/04/2026', name: 'Raghvendra', dept: 'IT', query: 'Understanding of Finance + personol & personal data', tool: 'Claude', status: 'Resolved', remarks: '', comments: [] },
    { id: 7, date: '16/04/2026', name: 'Adarash', dept: 'Purchase', query: 'Query related to HR manual', tool: 'Notebook LM', status: 'Resolved', remarks: '', comments: [] },
    { id: 8, date: '16/04/2026', name: 'Tannu', dept: 'HR', query: 'Query related to HR manual', tool: 'Notebook LM', status: 'Resolved', remarks: '', comments: [] },
    { id: 9, date: '16/04/2026', name: 'Surjeet', dept: 'PA', query: 'Query related to Sheet Connector', tool: 'Denny + Claude', status: 'Resolved', remarks: '', comments: [] },
    { id: 10, date: '17/04/2026', name: 'Viral Sharya', dept: 'Purchase', query: 'Query related to Understanding Denny', tool: 'Denny', status: 'Resolved', remarks: '', comments: [] },
  ]);

  const [assignments, setAssignments] = useState([
    { id: 1, date: '13/04/2026', topic: 'Focus on the fundamental architecture of the Claude AI platform and mastering effective prompting techniques', completed: false, comments: [] },
    { id: 2, date: '14/04/2026', topic: 'Day 4 Creating Presentations and Content - A practical, hands-on session demonstrating how to create Genius, Notebooks,LM', completed: false, comments: [] },
    { id: 3, date: '15/04/2026', topic: 'Day 8 Introduction to Claude Skills and Connectors - This session empowers employees of Claude', completed: false, comments: [] },
    { id: 4, date: '16/04/2026', topic: 'Day 11 Recap of Claude Skills and Connectors', completed: false, comments: [] },
    { id: 5, date: '17/04/2026', topic: 'Assignment 4 - Understand the advanced capabilities of Claude Skills feature', completed: false, comments: [] },
    { id: 6, date: '20/04/2026', topic: 'Assignment 5 - Introduction to AI Artifacts Feature - Dive into Claude Artifacts feature', completed: false, comments: [] },
  ]);

  const [newQuery, setNewQuery] = useState({ name: '', dept: '', query: '', tool: '', status: 'Pending', remarks: '' });
  const [expandedEmployee, setExpandedEmployee] = useState(null);
  const [expandedQuery, setExpandedQuery] = useState(null);
  const [expandedAssignment, setExpandedAssignment] = useState(null);
  const [newComments, setNewComments] = useState({});

  const addQuery = () => {
    if (newQuery.name && newQuery.dept && newQuery.query) {
      setQueries([...queries, { id: queries.length + 1, date: new Date().toLocaleDateString(), ...newQuery, comments: [] }]);
      setNewQuery({ name: '', dept: '', query: '', tool: '', status: 'Pending', remarks: '' });
    }
  };

  const updateEmployee = (id, field, value) => {
    setEmployees(employees.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const updateQuery = (id, field, value) => {
    setQueries(queries.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const updateAssignment = (id, field, value) => {
    setAssignments(assignments.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const deleteQuery = (id) => {
    setQueries(queries.filter(q => q.id !== id));
  };

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  const addComment = (type, id) => {
    const comment = newComments[`${type}-${id}`];
    if (!comment) return;

    if (type === 'employee') {
      setEmployees(employees.map(e => 
        e.id === id ? { ...e, comments: [...e.comments, { text: comment, time: new Date().toLocaleString() }] } : e
      ));
    } else if (type === 'query') {
      setQueries(queries.map(q => 
        q.id === id ? { ...q, comments: [...q.comments, { text: comment, time: new Date().toLocaleString() }] } : q
      ));
    } else if (type === 'assignment') {
      setAssignments(assignments.map(a => 
        a.id === id ? { ...a, comments: [...a.comments, { text: comment, time: new Date().toLocaleString() }] } : a
      ));
    }
    setNewComments({ ...newComments, [`${type}-${id}`]: '' });
  };

  const CommentSection = ({ type, id, comments }) => (
    <div className="mt-4 border-t pt-3 bg-gray-50 rounded p-3">
      <h4 className="text-xs font-bold text-gray-700 mb-3">💬 Comments</h4>
      <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
        {comments && comments.length > 0 ? (
          comments.map((cmt, idx) => (
            <div key={idx} className="text-xs bg-white p-2 rounded border border-gray-200">
              <p className="text-gray-800">{cmt.text}</p>
              <p className="text-gray-400 text-xs mt-1">{cmt.time}</p>
            </div>
          ))
        ) : (
          <p className="text-xs text-gray-400">No comments yet</p>
        )}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add comment..."
          value={newComments[`${type}-${id}`] || ''}
          onChange={(e) => setNewComments({ ...newComments, [`${type}-${id}`]: e.target.value })}
          className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded"
          onKeyPress={(e) => e.key === 'Enter' && addComment(type, id)}
        />
        <button
          onClick={() => addComment(type, id)}
          className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
        >
          <Send size={14} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Paramount Tracker</h1>
          <p className="text-gray-600">AI Proficiency & Prompting Fundamentals Training</p>
          <p className="text-xs text-gray-500 mt-2">✏️ Everything is editable • 💬 Management can add comments to any item</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow flex-wrap">
          {['attendance', 'queries', 'assignments'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 md:px-6 py-2 rounded font-semibold transition text-sm md:text-base ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Session Attendance</h2>
              <p className="text-gray-600 text-sm">Total Employees: {employees.length}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border-collapse">
                <thead className="bg-blue-600 text-white sticky top-0">
                  <tr>
                    <th className="px-2 md:px-4 py-3 text-left">Name</th>
                    <th className="px-2 md:px-4 py-3 text-left">Dept</th>
                    <th className="px-1 md:px-3 py-3">S1</th>
                    <th className="px-1 md:px-3 py-3">S2</th>
                    <th className="px-1 md:px-3 py-3">S3</th>
                    <th className="px-1 md:px-3 py-3">S4</th>
                    <th className="px-1 md:px-3 py-3">S5</th>
                    <th className="px-1 md:px-3 py-3">S6</th>
                    <th className="px-1 md:px-3 py-3">S7</th>
                    <th className="px-2 md:px-4 py-3">%</th>
                    <th className="px-2 md:px-4 py-3">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp, idx) => (
                    <React.Fragment key={emp.id}>
                      <tr className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-2 md:px-4 py-2 border border-gray-200"><input type="text" value={emp.name} onChange={(e) => updateEmployee(emp.id, 'name', e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded text-sm" /></td>
                        <td className="px-2 md:px-4 py-2 border border-gray-200"><input type="text" value={emp.dept} onChange={(e) => updateEmployee(emp.id, 'dept', e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded text-xs" /></td>
                        {['s1', 's2', 's3', 's4', 's5', 's6', 's7'].map(session => (
                          <td key={session} className="px-1 md:px-3 py-2 text-center border border-gray-200">
                            <select
                              value={emp[session]}
                              onChange={(e) => updateEmployee(emp.id, session, e.target.value)}
                              className={`px-1 py-1 rounded text-xs font-semibold w-full ${
                                emp[session] === 'Yes' ? 'bg-green-100 text-green-800' :
                                emp[session] === 'No' ? 'bg-red-100 text-red-800' :
                                emp[session] === 'Leave' ? 'bg-yellow-100 text-yellow-800' :
                                emp[session] === 'On Leave' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100'
                              }`}
                            >
                              <option>Yes</option>
                              <option>No</option>
                              <option>Leave</option>
                              <option>On Leave</option>
                              <option>Out of town</option>
                            </select>
                          </td>
                        ))}
                        <td className="px-2 md:px-4 py-3 text-center font-semibold text-green-600 border border-gray-200">{emp.attendance}</td>
                        <td className="px-2 md:px-4 py-2 border border-gray-200">
                          <button
                            onClick={() => setExpandedEmployee(expandedEmployee === emp.id ? null : emp.id)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <MessageCircle size={16} />
                          </button>
                        </td>
                      </tr>
                      {expandedEmployee === emp.id && (
                        <tr className="bg-blue-50">
                          <td colSpan="11" className="p-4">
                            <CommentSection type="employee" id={emp.id} comments={emp.comments} />
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Queries Tab */}
        {activeTab === 'queries' && (
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Query Tracker</h2>
              <p className="text-gray-600 text-sm">Total Queries: {queries.length}</p>
            </div>
            
            {/* Add New Query */}
            <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200">
              <h3 className="font-bold text-gray-900 mb-4">➕ Add New Query</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
                <input type="text" placeholder="Name" value={newQuery.name} onChange={(e) => setNewQuery({ ...newQuery, name: e.target.value })} className="px-3 py-2 border border-gray-300 rounded text-sm" />
                <input type="text" placeholder="Department" value={newQuery.dept} onChange={(e) => setNewQuery({ ...newQuery, dept: e.target.value })} className="px-3 py-2 border border-gray-300 rounded text-sm" />
                <input type="text" placeholder="Tool" value={newQuery.tool} onChange={(e) => setNewQuery({ ...newQuery, tool: e.target.value })} className="px-3 py-2 border border-gray-300 rounded text-sm" />
                <select value={newQuery.status} onChange={(e) => setNewQuery({ ...newQuery, status: e.target.value })} className="px-3 py-2 border border-gray-300 rounded text-sm">
                  <option>Pending</option>
                  <option>Resolved</option>
                  <option>Ongoing</option>
                </select>
              </div>
              <textarea placeholder="Query/Problem" value={newQuery.query} onChange={(e) => setNewQuery({ ...newQuery, query: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded mb-3 text-sm" rows="2" />
              <button onClick={addQuery} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm">+ Add Query</button>
            </div>

            {/* Queries List */}
            <div className="space-y-3">
              {queries.map(query => (
                <React.Fragment key={query.id}>
                  <div className="border border-gray-300 rounded-lg p-4 hover:bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-3 mb-3">
                      <input type="text" value={query.date} onChange={(e) => updateQuery(query.id, 'date', e.target.value)} className="px-2 py-1 border border-gray-300 rounded text-xs" placeholder="Date" />
                      <input type="text" value={query.name} onChange={(e) => updateQuery(query.id, 'name', e.target.value)} className="px-2 py-1 border border-gray-300 rounded text-xs" placeholder="Name" />
                      <input type="text" value={query.dept} onChange={(e) => updateQuery(query.id, 'dept', e.target.value)} className="px-2 py-1 border border-gray-300 rounded text-xs" placeholder="Dept" />
                      <input type="text" value={query.tool} onChange={(e) => updateQuery(query.id, 'tool', e.target.value)} className="px-2 py-1 border border-gray-300 rounded text-xs" placeholder="Tool" />
                      <select value={query.status} onChange={(e) => updateQuery(query.id, 'status', e.target.value)} className={`px-2 py-1 rounded text-xs font-semibold ${query.status === 'Resolved' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                        <option>Pending</option>
                        <option>Resolved</option>
                        <option>Ongoing</option>
                      </select>
                      <button onClick={() => deleteQuery(query.id)} className="text-red-600 hover:text-red-800"><X size={16} /></button>
                    </div>
                    <textarea value={query.query} onChange={(e) => updateQuery(query.id, 'query', e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded mb-2 text-sm" rows="2" />
                    <div className="flex gap-2">
                      <input type="text" value={query.remarks} onChange={(e) => updateQuery(query.id, 'remarks', e.target.value)} placeholder="Remarks..." className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm" />
                      <button onClick={() => setExpandedQuery(expandedQuery === query.id ? null : query.id)} className="text-blue-600"><MessageCircle size={16} /></button>
                    </div>
                    {expandedQuery === query.id && (
                      <CommentSection type="query" id={query.id} comments={query.comments} />
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Assignments & Curriculum</h2>
            <div className="space-y-4">
              {assignments.map(assign => (
                <React.Fragment key={assign.id}>
                  <div className="border-l-4 border-blue-600 bg-blue-50 p-4 rounded">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <input type="text" value={assign.date} onChange={(e) => updateAssignment(assign.id, 'date', e.target.value)} className="text-xs bg-white px-2 py-1 border border-gray-300 rounded mb-2 w-32" placeholder="Date" />
                        <textarea value={assign.topic} onChange={(e) => updateAssignment(assign.id, 'topic', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded text-sm" rows="2" />
                      </div>
                      <div className="flex gap-2 ml-2">
                        <label className="flex items-center gap-2 text-sm">
                          <input type="checkbox" checked={assign.completed} onChange={(e) => updateAssignment(assign.id, 'completed', e.target.checked)} />
                          Done
                        </label>
                        <button onClick={() => deleteAssignment(assign.id)} className="text-red-600"><X size={16} /></button>
                        <button onClick={() => setExpandedAssignment(expandedAssignment === assign.id ? null : assign.id)} className="text-blue-600"><MessageCircle size={16} /></button>
                      </div>
                    </div>
                    {expandedAssignment === assign.id && (
                      <CommentSection type="assignment" id={assign.id} comments={assign.comments} />
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>
            <button onClick={() => setAssignments([...assignments, { id: Math.max(...assignments.map(a => a.id), 0) + 1, date: new Date().toLocaleDateString(), topic: '', completed: false, comments: [] }])} className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">+ Add Assignment</button>
          </div>
        )}
      </div>
    </div>
  );
}
