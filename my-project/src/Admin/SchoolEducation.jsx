import { useState } from "react";
import ReactQuill from "react-quill";
import { FaTrash, FaEdit } from "react-icons/fa";
import "react-quill/dist/quill.snow.css";

export default function SchoolEducation() {
  const [boards, setBoards] = useState([]);
  const [blogs, setBlogs] = useState([]);

  /* CREATE BOARD / CLASS / SUBJECT */
  const [boardName, setBoardName] = useState("");
  const [className, setClassName] = useState("");
  const [subjectName, setSubjectName] = useState("");

  /* BLOG FORM */
  const [blogForm, setBlogForm] = useState({
    boardIndex: "",
    classIndex: "",
    subject: "",
    title: "",
    author: "",
    tags: "",
    publish: false,
    content: "",
  });

  /* ================= CREATE DATA ================= */
  const handleCreate = () => {
    if (!boardName || !className || !subjectName) return;

    const updated = [...boards];
    let bIndex = updated.findIndex(b => b.name === boardName);

    if (bIndex === -1) {
      updated.push({
        name: boardName,
        classes: [{ name: className, subjects: [subjectName] }],
      });
    } else {
      let cIndex = updated[bIndex].classes.findIndex(
        c => c.name === className
      );

      if (cIndex === -1) {
        updated[bIndex].classes.push({
          name: className,
          subjects: [subjectName],
        });
      } else {
        if (
          !updated[bIndex].classes[cIndex].subjects.includes(subjectName)
        ) {
          updated[bIndex].classes[cIndex].subjects.push(subjectName);
        }
      }
    }

    setBoards(updated);
    setBoardName("");
    setClassName("");
    setSubjectName("");
  };

  /* ================= BLOG CREATE ================= */
  const createBlog = () => {
    if (
      blogForm.boardIndex === "" ||
      blogForm.classIndex === "" ||
      !blogForm.subject ||
      !blogForm.title
    )
      return;

    setBlogs([...blogs, blogForm]);

    setBlogForm({
      boardIndex: "",
      classIndex: "",
      subject: "",
      title: "",
      author: "",
      tags: "",
      publish: false,
      content: "",
    });
  };

  const deleteBlog = (i) => {
    const updated = [...blogs];
    updated.splice(i, 1);
    setBlogs(updated);
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 w-500 min-h-full ml-64 mr-0 mt-16">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* ================= CREATE BOARD DATA ================= */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Create Board / Class / Subject</h2>

          <div className="grid md:grid-cols-4 gap-4">
            <input
              className="border p-2 rounded"
              placeholder="Board Name"
              value={boardName}
              onChange={(e) => setBoardName(e.target.value)}
            />
            <input
              className="border p-2 rounded"
              placeholder="Class Name"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />
            <input
              className="border p-2 rounded"
              placeholder="Subject Name"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
            />
            <button
              onClick={handleCreate}
              className="bg-blue-600 text-white rounded"
            >
              Create
            </button>
          </div>
        </div>

        {/* ================= BLOG CREATE ================= */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Create Blog</h2>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            {/* BOARD */}
            <select
              className="border p-2 rounded"
              value={blogForm.boardIndex}
              onChange={(e) =>
                setBlogForm({
                  ...blogForm,
                  boardIndex: e.target.value,
                  classIndex: "",
                  subject: "",
                })
              }
            >
              <option value="">Select Board</option>
              {boards.map((b, i) => (
                <option key={i} value={i}>{b.name}</option>
              ))}
            </select>

            {/* CLASS */}
            <select
              className="border p-2 rounded"
              value={blogForm.classIndex}
              onChange={(e) =>
                setBlogForm({ ...blogForm, classIndex: e.target.value })
              }
            >
              <option value="">Select Class</option>
              {blogForm.boardIndex !== "" &&
                boards[blogForm.boardIndex]?.classes.map((c, i) => (
                  <option key={i} value={i}>{c.name}</option>
                ))}
            </select>

            {/* SUBJECT */}
            <select
              className="border p-2 rounded"
              value={blogForm.subject}
              onChange={(e) =>
                setBlogForm({ ...blogForm, subject: e.target.value })
              }
            >
              <option value="">Select Subject</option>
              {blogForm.boardIndex !== "" &&
                blogForm.classIndex !== "" &&
                boards[blogForm.boardIndex]?.classes[
                  blogForm.classIndex
                ]?.subjects.map((s, i) => (
                  <option key={i}>{s}</option>
                ))}
            </select>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input
              className="border p-2 rounded"
              placeholder="Blog Title"
              value={blogForm.title}
              onChange={(e) =>
                setBlogForm({ ...blogForm, title: e.target.value })
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Author"
              value={blogForm.author}
              onChange={(e) =>
                setBlogForm({ ...blogForm, author: e.target.value })
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Tags (comma separated)"
              value={blogForm.tags}
              onChange={(e) =>
                setBlogForm({ ...blogForm, tags: e.target.value })
              }
            />
          </div>

          <label className="flex items-center gap-2 mb-4">
            <input
              type="checkbox"
              checked={blogForm.publish}
              onChange={(e) =>
                setBlogForm({ ...blogForm, publish: e.target.checked })
              }
            />
            Publish
          </label>

          <ReactQuill
            theme="snow"
            value={blogForm.content}
            onChange={(v) =>
              setBlogForm({ ...blogForm, content: v })
            }
          />

          <button
            onClick={createBlog}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded"
          >
            Create Blog
          </button>
        </div>

        {/* ================= BLOG DATA ================= */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Created Blogs</h2>

          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Board</th>
                <th className="border p-2">Class</th>
                <th className="border p-2">Subject</th>
                <th className="border p-2">Title</th>
                <th className="border p-2">Author</th>
                <th className="border p-2">Publish</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {blogs.map((b, i) => (
                <tr key={i} className="text-center">
                  <td className="border p-2">{boards[b.boardIndex]?.name}</td>
                  <td className="border p-2">
                    {boards[b.boardIndex]?.classes[b.classIndex]?.name}
                  </td>
                  <td className="border p-2">{b.subject}</td>
                  <td className="border p-2">{b.title}</td>
                  <td className="border p-2">{b.author}</td>
                  <td className="border p-2">
                    {b.publish ? "Yes" : "No"}
                  </td>
                  <td className="border p-2 flex justify-center gap-3">
                    <button className="text-blue-600">
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => deleteBlog(i)}
                      className="text-red-600"
                    >
                      <FaTrash />
                    </button>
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
