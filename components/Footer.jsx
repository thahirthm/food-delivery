'use client';

export default function Footer() {
  return (
    <footer className="bg-[#f9f7ed] border-t border-gray-200 pt-16 ">
      <div className="container mx-auto px-4 ">
        <div className="grid grid-cols-1 md:grid-cols-4 md:gap-12 mb-12">
          <div>
            <div className="space-y-4">
              <div className="text-gray-700">
                <p className="font-semibold text-gray-800">245 Market Street, San</p>
                <p className="font-semibold text-gray-800">Francisco, CA 94105</p>
              </div>
              <div className="text-gray-700">
                <p className="font-semibold text-gray-800">info@eatsdelivery.com</p>
                <p className="font-semibold text-gray-800">+1 415 555 01 34</p>
              </div>
            </div>
          </div>
          <div></div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Follow Us</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Twitter</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Facebook</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Instagram</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Youtube</a></li>
            </ul>
          </div>

        
          <div className="flex items-end justify-end">
            <p className="text-gray-600 text-sm text-right">© THAHIR . All Rights Reserved.</p>
          </div>
        </div>

      </div>
            <h2 className="md:text-[12rem] text-[3rem] text-center font-bold  text-[#ef451c] " >Eatlymeal</h2>
   
   
    </footer>
  );
}
