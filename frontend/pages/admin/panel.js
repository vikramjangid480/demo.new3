import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { useAuth } from '../../contexts/AuthContext'

const AdminPanel = () => {
  const { user, logout } = useAuth()
  const router = useRouter()

  // Tabs state
  const [activeTab, setActiveTab] = useState('blogs')

  // Blog form state
  const [showForm, setShowForm] = useState(false)
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: 'Getting Started with React',
      excerpt: 'A comprehensive guide to React development...',
      category: 'technology',
      status: 'published',
      featured: true,
      created: '2024-01-15',
    },
    {
      id: 2,
      title: 'Top 10 Books for Developers',
      excerpt: 'Essential reading list for software developers...',
      category: 'books',
      status: 'draft',
      featured: false,
      created: '2024-01-10',
    },
  ])
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    tags: '',
    content: '',
    excerpt: '',
    metaTitle: '',
    metaDescription: '',
    status: 'draft',
    isFeatured: false,
  })

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.push('/admin')
    }
  }, [user, router])

  const handleLogout = () => {
    logout()
    router.push('/admin')
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newBlog = {
      id: blogs.length + 1,
      title: formData.title,
      excerpt: formData.excerpt,
      category: formData.category,
      status: formData.status,
      featured: formData.isFeatured,
      created: new Date().toISOString().split('T')[0],
    }
    setBlogs([...blogs, newBlog])
    setFormData({
      title: '',
      category: '',
      tags: '',
      content: '',
      excerpt: '',
      metaTitle: '',
      metaDescription: '',
      status: 'draft',
      isFeatured: false,
    })
    setShowForm(false)
  }

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((blog) => blog.id !== id))
  }

  if (!user) {
    return (
      <>
        <Head>
          <title>Loading... - Admin Panel</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-slate-600">Loading...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>Admin Panel - Boganto</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 flex-wrap gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Admin Panel</h1>
                <p className="text-slate-600 text-sm">Manage your blog content and settings</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-slate-600 text-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <span>Welcome, {user?.email || 'Admin'}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Tabs */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="flex gap-6 border-b border-gray-200 mb-6">
            <button
              onClick={() => setActiveTab('blogs')}
              className={`pb-2 text-sm font-medium ${
                activeTab === 'blogs'
                  ? 'text-orange-600 border-b-2 border-orange-500'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Manage Blogs
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`pb-2 text-sm font-medium ${
                activeTab === 'settings'
                  ? 'text-orange-600 border-b-2 border-orange-500'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Settings
            </button>
          </nav>

          {/* Blog Tab */}
          {activeTab === 'blogs' && (
            <>
              {/* Action Bar */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800">
                  {showForm ? 'Create Blog' : 'All Blogs'}
                </h2>
                <div className="flex gap-2">
                  {!showForm ? (
                    <button
                      onClick={() => setShowForm(true)}
                      className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-600"
                    >
                      + Add New Blog
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowForm(false)}
                      className="px-4 py-2 bg-gray-100 text-slate-700 text-sm rounded-lg hover:bg-gray-200"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              {/* Blog Form */}
              {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow mb-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2"
                    >
                      <option value="">Select category</option>
                      <option value="technology">Technology</option>
                      <option value="books">Books</option>
                      <option value="science">Science</option>
                      <option value="lifestyle">Lifestyle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Content *</label>
                    <textarea
                      name="content"
                      value={formData.content}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2"
                      rows={6}
                    ></textarea>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="isFeatured"
                      checked={formData.isFeatured}
                      onChange={handleInputChange}
                    />
                    <label className="text-sm font-medium text-slate-700">Featured Article</label>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    Create Blog
                  </button>
                </form>
              )}

              {/* Blogs Table */}
              <div className="bg-white rounded-xl shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-medium">
                      <tr>
                        <th className="px-6 py-3 text-left">Title</th>
                        <th className="px-6 py-3 text-left">Category</th>
                        <th className="px-6 py-3 text-left">Status</th>
                        <th className="px-6 py-3 text-left">Featured</th>
                        <th className="px-6 py-3 text-left">Created</th>
                        <th className="px-6 py-3 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {blogs.map((blog) => (
                        <tr key={blog.id}>
                          <td className="px-6 py-4">
                            <h4 className="font-semibold text-slate-800">{blog.title}</h4>
                            <p className="text-xs text-gray-600">{blog.excerpt}</p>
                          </td>
                          <td>
                            <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 capitalize">
                              {blog.category}
                            </span>
                          </td>
                          <td>
                            <span
                              className={`px-3 py-1 text-xs rounded-full capitalize ${
                                blog.status === 'published'
                                  ? 'bg-green-100 text-green-700'
                                  : blog.status === 'draft'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-gray-200 text-gray-600'
                              }`}
                            >
                              {blog.status}
                            </span>
                          </td>
                          <td>
                            <span
                              className={`px-2 py-1 text-xs rounded ${
                                blog.featured
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-gray-200 text-gray-600'
                              }`}
                            >
                              {blog.featured ? '✓' : '-'}
                            </span>
                          </td>
                          <td className="px-6 py-4">{blog.created}</td>
                          <td className="flex gap-2 px-6 py-4">
                            <button className="p-2 bg-sky-100 text-sky-700 rounded hover:bg-sky-200">
                              View
                            </button>
                            <button className="p-2 bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200">
                              Edit
                            </button>
                            <button
                              onClick={() => deleteBlog(blog.id)}
                              className="p-2 bg-red-100 text-red-700 rounded hover:bg-red-200"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Settings</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 border rounded-lg bg-gray-50">
                  <h3 className="font-semibold text-slate-800">General Settings</h3>
                  <p className="text-sm text-slate-600">Configure general blog settings</p>
                  <button className="mt-2 px-4 py-2 bg-gray-100 text-slate-700 rounded-lg hover:bg-gray-200">
                    Configure
                  </button>
                </div>
                <div className="p-4 border rounded-lg bg-gray-50">
                  <h3 className="font-semibold text-slate-800">User Management</h3>
                  <p className="text-sm text-slate-600">Manage admin users and permissions</p>
                  <button className="mt-2 px-4 py-2 bg-gray-100 text-slate-700 rounded-lg hover:bg-gray-200">
                    Manage Users
                  </button>
                </div>
                <div className="p-4 border rounded-lg bg-gray-50">
                  <h3 className="font-semibold text-slate-800">Categories</h3>
                  <p className="text-sm text-slate-600">Add, edit or remove categories</p>
                  <button className="mt-2 px-4 py-2 bg-gray-100 text-slate-700 rounded-lg hover:bg-gray-200">
                    Manage Categories
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  )
}

export default AdminPanel
