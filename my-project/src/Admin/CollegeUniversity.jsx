import { useState } from "react";
import ReactQuill from "react-quill";
import { FaTrash, FaEdit, FaUpload } from "react-icons/fa";
import "react-quill/dist/quill.snow.css";

export default function CollegeUniversity() {
  const [universities, setUniversities] = useState([]);
  const [blogs, setBlogs] = useState([]);

  /* ================= CREATE STRUCTURE ================= */
  const [form, setForm] = useState({
    university: "",
    course: "",
    department: "",
    semester: "",
    subject: "",
  });

  const createStructure = () => {
    const { university, course, department, semester, subject } = form;
    if (!university || !course || !department || !semester || !subject) return;

    const data = [...universities];
    let u = data.find((x) => x.name === university);

    if (!u) {
      data.push({
        name: university,
        courses: [{
          name: course,
          departments: [{
            name: department,
            semesters: [{ name: semester, subjects: [subject] }],
          }],
        }],
      });
    } else {
      let c = u.courses.find((x) => x.name === course);
      if (!c) {
        u.courses.push({
          name: course,
          departments: [{
            name: department,
            semesters: [{ name: semester, subjects: [subject] }],
          }],
        });
      } else {
        let d = c.departments.find((x) => x.name === department);
        if (!d) {
          c.departments.push({
            name: department,
            semesters: [{ name: semester, subjects: [subject] }],
          });
        } else {
          let s = d.semesters.find((x) => x.name === semester);
          if (!s) {
            d.semesters.push({ name: semester, subjects: [subject] });
          } else if (!s.subjects.includes(subject)) {
            s.subjects.push(subject);
          }
        }
      }
    }

    setUniversities(data);
    setForm({ university: "", course: "", department: "", semester: "", subject: "" });
  };

  /* ================= BLOG FORM ================= */
  const [blog, setBlog] = useState({
    u: "",
    c: "",
    d: "",
    s: "",
    subject: "",
    title: "",
    author: "",
    tags: "",
    public: false,
    content: "",
    file: null,
  });

  const createBlog = () => {
    if (!blog.title || blog.u === "") return;
    setBlogs([...blogs, blog]);
    setBlog({
      u: "",
      c: "",
      d: "",
      s: "",
      subject: "",
      title: "",
      author: "",
      tags: "",
      public: false,
      content: "",
      file: null,
    });
  };

  const deleteBlog = (i) => {
    const copy = [...blogs];
    copy.splice(i, 1);
    setBlogs(copy);
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 w-500 min-h-full ml-64 mr-0 mt-16">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* ================= CREATE STRUCTURE ================= */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Create University Structure</h2>

          <div className="grid md:grid-cols-5 gap-3">
            {["university","course","department","semester","subject"].map((f) => (
              <input
                key={f}
                placeholder={f.replace(/^\w/, c => c.toUpperCase())}
                className="border p-2 rounded"
                value={form[f]}
                onChange={(e) => setForm({ ...form, [f]: e.target.value })}
              />
            ))}
          </div>

          <button
            onClick={createStructure}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
          >
            Create
          </button>
        </div>

        {/* ================= CREATE BLOG ================= */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Create Blog</h2>

          {/* DROPDOWNS */}
          <div className="grid md:grid-cols-5 gap-3 mb-4">
            <select className="border p-2 rounded" value={blog.u}
              onChange={(e)=>setBlog({...blog,u:e.target.value,c:"",d:"",s:"",subject:""})}>
              <option value="">University</option>
              {universities.map((x,i)=><option key={i} value={i}>{x.name}</option>)}
            </select>

            <select className="border p-2 rounded" value={blog.c}
              onChange={(e)=>setBlog({...blog,c:e.target.value,d:"",s:"",subject:""})}>
              <option value="">Course</option>
              {blog.u!=="" && universities[blog.u]?.courses.map((x,i)=>
                <option key={i} value={i}>{x.name}</option>
              )}
            </select>

            <select className="border p-2 rounded" value={blog.d}
              onChange={(e)=>setBlog({...blog,d:e.target.value,s:"",subject:""})}>
              <option value="">Department</option>
              {blog.c!=="" && universities[blog.u]?.courses[blog.c]?.departments.map((x,i)=>
                <option key={i} value={i}>{x.name}</option>
              )}
            </select>

            <select className="border p-2 rounded" value={blog.s}
              onChange={(e)=>setBlog({...blog,s:e.target.value,subject:""})}>
              <option value="">Semester</option>
              {blog.d!=="" && universities[blog.u]?.courses[blog.c]?.departments[blog.d]?.semesters.map((x,i)=>
                <option key={i} value={i}>{x.name}</option>
              )}
            </select>

            <select className="border p-2 rounded" value={blog.subject}
              onChange={(e)=>setBlog({...blog,subject:e.target.value})}>
              <option value="">Subject</option>
              {blog.s!=="" && universities[blog.u]?.courses[blog.c]?.departments[blog.d]?.semesters[blog.s]?.subjects.map((x,i)=>
                <option key={i}>{x}</option>
              )}
            </select>
          </div>

          {/* META */}
          <div className="grid md:grid-cols-3 gap-3 mb-4">
            <input className="border p-2 rounded" placeholder="Blog Title"
              value={blog.title} onChange={(e)=>setBlog({...blog,title:e.target.value})}/>
            <input className="border p-2 rounded" placeholder="Author"
              value={blog.author} onChange={(e)=>setBlog({...blog,author:e.target.value})}/>
            <input className="border p-2 rounded" placeholder="Tags"
              value={blog.tags} onChange={(e)=>setBlog({...blog,tags:e.target.value})}/>
          </div>

          <label className="flex items-center gap-2 mb-4">
            <input type="checkbox"
              checked={blog.public}
              onChange={(e)=>setBlog({...blog,public:e.target.checked})}/>
            Public
          </label>

          {/* ===== EDITOR HEADER (UPLOAD RIGHT SIDE) ===== */}
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-gray-700">
              Content Editor
            </span>

            <label className="flex items-center gap-2 cursor-pointer text-blue-600">
              <FaUpload />
              <span className="text-sm">Upload</span>
              <input
                type="file"
                hidden
                onChange={(e)=>setBlog({...blog,file:e.target.files[0]})}
              />
            </label>
          </div>

          {/* TEXT EDITOR */}
          <ReactQuill
            theme="snow"
            value={blog.content}
            onChange={(v)=>setBlog({...blog,content:v})}
          />

          <button onClick={createBlog}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded">
            Create Blog
          </button>
        </div>

        {/* ================= BLOG LIST ================= */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Created Blogs</h2>

          <table className="w-full border text-sm">
            <thead className="bg-gray-200">
              <tr>
                {["University","Course","Department","Semester","Subject","Title","Author","Public","Action"].map(h=>(
                  <th key={h} className="border p-2">{h}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {blogs.map((b,i)=>(
                <tr key={i} className="text-center">
                  <td className="border p-2">{universities[b.u]?.name}</td>
                  <td className="border p-2">{universities[b.u]?.courses[b.c]?.name}</td>
                  <td className="border p-2">{universities[b.u]?.courses[b.c]?.departments[b.d]?.name}</td>
                  <td className="border p-2">{universities[b.u]?.courses[b.c]?.departments[b.d]?.semesters[b.s]?.name}</td>
                  <td className="border p-2">{b.subject}</td>
                  <td className="border p-2">{b.title}</td>
                  <td className="border p-2">{b.author}</td>
                  <td className="border p-2">{b.public ? "Yes" : "No"}</td>
                  <td className="border p-2 flex justify-center gap-3">
                    <FaEdit className="text-blue-600 cursor-pointer"/>
                    <FaTrash onClick={()=>deleteBlog(i)} className="text-red-600 cursor-pointer"/>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
