import { motion } from 'motion/react';
import { Download, FileText, Eye } from 'lucide-react';

export function Resume() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/src/imports/Diya_Gurung_CV.pdf';
    link.download = 'Diya_Gurung_CV.pdf';
    link.click();
  };

  const handleView = () => {
    window.open('/src/imports/Diya_Gurung_CV.pdf', '_blank');
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Resume
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-1 rounded-2xl">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                  <FileText className="w-12 h-12 text-white" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Download My CV
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl">
                  Get a comprehensive overview of my professional experience, education,
                  skills, and qualifications. Available for download in PDF format.
                </p>

                <div className="flex flex-wrap gap-4 justify-center">
                  <button
                    onClick={handleView}
                    className="group px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
                  >
                    <Eye className="w-5 h-5" />
                    View Resume
                  </button>
                  <button
                    onClick={handleDownload}
                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
                  >
                    <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                    Download PDF
                  </button>
                </div>

                <div className="mt-8 grid sm:grid-cols-3 gap-4 w-full">
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 p-4 rounded-xl border border-blue-100 dark:border-gray-700">
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Format</p>
                    <p className="font-semibold text-gray-900 dark:text-white">PDF</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 p-4 rounded-xl border border-purple-100 dark:border-gray-700">
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Pages</p>
                    <p className="font-semibold text-gray-900 dark:text-white">1 Page</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 p-4 rounded-xl border border-pink-100 dark:border-gray-700">
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Updated</p>
                    <p className="font-semibold text-gray-900 dark:text-white">2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
