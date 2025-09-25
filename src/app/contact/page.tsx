export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-lg">
      <h2 className="text-3xl font-bold mb-4 text-center">Contact Us</h2>
      <form className="bg-white p-6 rounded-2xl shadow-md">
        <input type="text" placeholder="Name" className="w-full border rounded p-2 mb-3" />
        <input type="email" placeholder="Email" className="w-full border rounded p-2 mb-3" />
        <textarea placeholder="Message" className="w-full border rounded p-2 mb-3"></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full">Send</button>
      </form>
    </div>
  );
}
