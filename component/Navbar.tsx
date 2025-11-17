"use client";

function Navbar() {
  return (
    <div className="hidden md:flex flex-row justify-between border-b border-gray-200 text-gray-500">
      <div className="flex flex-row p-2">
        <div className="m-4 w-10 text-sm lg:text-base">
          <a href="/">AEON</a>
        </div>
        <div className="m-4 flex flex-row w-80">
          <div className="text-sm lg:text-base mx-2">
            <a href="/login">Login</a>
          </div>
          <div className="mx-2 text-sm lg:text-base">
            <a href="#">Showcase</a>
          </div>
          <div className="mx-2 text-sm lg:text-base">
            <a href="#">Docs</a>
          </div>
          <div className="mx-2 text-sm lg:text-base">
            <a href="#">Blog</a>
          </div>
          <div className="mx-2 text-sm lg:text-base">
            <a href="#">Analytics</a>
          </div>
          <div className="mx-2 text-sm lg:text-base">
            <a href="#">Templates</a>
          </div>
          <div className="mx-2 text-sm lg:text-base">
            <a href="#">Enterprise</a>
          </div>
        </div>
      </div>
      <div className="m-4 text-sm lg:text-base">
        <input
          id="documentation"
          type="text"
          name="documentation"
          placeholder="Search documentation..."
          className="bg-gray-100 placeholder:text-gray-500 focus:outline-none italic rounded-lg p-2"
        />
      </div>
    </div>
  );
}

export default Navbar;
