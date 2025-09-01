import React from 'react';
import { Download, Smartphone } from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl w-full bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 text-center border border-gray-100">

        {/* Logo Placement */}
        <div className="mb-6 sm:mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl mx-auto flex items-center justify-center shadow-lg">
            <Smartphone className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" />
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mt-3 sm:mt-4 px-2">TatAI Home Assistant</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2 px-2">Download and get started today</p>
        </div>

        {/* QR Code with Real Image */}
        <div className="mb-4 sm:mb-6">
          <div className="w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 bg-white border-2 border-gray-200 rounded-xl sm:rounded-2xl mx-auto flex items-center justify-center shadow-sm p-2 sm:p-3 lg:p-4">
            <Image
              src="/qrcode_expo.dev.png"
              width={500}
              height={500}
              alt="Picture of the author"
            />
            {/* Fallback placeholder */}
            <div className="hidden text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gray-200 rounded-lg mx-auto mb-2 sm:mb-3 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className={`w-1.5 h-1.5 sm:w-2 sm:h-2 lg:w-2.5 lg:h-2.5 rounded-sm ${i % 2 === 0 ? 'bg-gray-800' : 'bg-gray-400'}`} />
                  ))}
                </div>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-gray-500 font-medium">QR Code</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm lg:text-base text-gray-500 font-medium mt-2 sm:mt-3">Scan to access download page</p>
        </div>

        {/* Installation Link */}
        <div className="space-y-3 sm:space-y-4">
          <a
            href="https://github.com/SubiCodes/tatai-landingpage/releases/download/apk/tataihomeassistant.apk"
            download
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 sm:py-4 lg:py-5 px-4 sm:px-6 rounded-lg sm:rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base lg:text-lg"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
            Download App
          </a>

          <p className="text-xs sm:text-sm lg:text-base text-gray-500 px-2">
            Or visit{' '}
            <a
              href="https://expo.dev/accounts/subicodes/projects/tatai-home-assistant/builds/7a8c9caa-da29-4529-85d6-4ea45c99eb92?fbclid=IwY2xjawMiaN1leHRuA2FlbQIxMQABHvoznrS6VAiT925NJ9mHH9XL7Z0MYTcxdkFpQUgSsp5ccrnVI-oZzNiccqLE_aem_dTY7LDphFKd9-otCBmRLbg/7a8c9caa-da29-4529-85d6-4ea45c99eb92"
              className="text-blue-600 hover:text-blue-800 font-medium underline decoration-2 underline-offset-2 hover:decoration-blue-800 transition-colors inline-block max-w-full"
              title="https://expo.dev/accounts/subicodes/projects/tatai-home-assistant/builds/7a8c9caa-da29-4529-85d6-4ea45c99eb92?fbclid=IwY2xjawMiaN1leHRuA2FlbQIxMQABHvoznrS6VAiT925NJ9mHH9XL7Z0MYTcxdkFpQUgSsp5ccrnVI-oZzNiccqLE_aem_dTY7LDphFKd9-otCBmRLbg/7a8c9caa-da29-4529-85d6-4ea45c99eb92"
            >
              <span className="sm:hidden">expo.dev/...tatai-home-assistant</span>
              <span className="hidden sm:inline lg:hidden">expo.dev/accounts/subicodes/...tatai-home-assistant</span>
              <span className="hidden lg:inline">expo.dev/accounts/subicodes/projects/tatai-home-assistant</span>
            </a>
          </p>
        </div>

        {/* Additional Info */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100">
          <p className="text-xs sm:text-sm text-gray-400">
            Available on Android Devices
          </p>
        </div>
      </div>
    </div>
  );
}