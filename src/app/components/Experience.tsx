import { motion } from 'motion/react';
import { Briefcase, Coffee } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'Remote Customer Service',
      company: 'Remote',
      icon: Briefcase,
      responsibilities: [
        'Handled customer inquiries through chats/email in a professional manner',
        'Resolved customer issues efficiently',
        'Managed multiple conversations and tasks simultaneously',
        'Managed accurate records of customer interactions',
      ],
    },
    {
      title: 'Barista',
      company: 'Shree Beans, Nayabazar',
      icon: Coffee,
      responsibilities: [
        'Prepared and served beverages while maintaining quality standards',
        'Provided excellent customer service in a fast-paced environment',
        'Handled cash transactions and maintained cleanliness',
        'Built positive relationships with customers through friendly service',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-600 to-purple-600" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                    {/* Left side */}
                    <div className={isEven ? 'md:text-right' : 'md:order-2'}>
                      <div
                        className={`inline-block bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300 ${
                          isEven ? 'md:mr-8' : 'md:ml-8'
                        }`}
                      >
                        <div
                          className={`flex items-center gap-3 mb-4 ${
                            isEven ? 'md:flex-row-reverse' : ''
                          }`}
                        >
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className={isEven ? 'md:text-right' : ''}>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {exp.title}
                            </h3>
                            <p className="text-blue-600 dark:text-blue-400">
                              {exp.company}
                            </p>
                          </div>
                        </div>

                        <ul
                          className={`space-y-3 text-gray-600 dark:text-gray-400 ${
                            isEven ? 'md:text-right' : ''
                          }`}
                        >
                          {exp.responsibilities.map((resp, idx) => (
                            <li
                              key={idx}
                              className={`flex items-start gap-2 ${
                                isEven ? 'md:flex-row-reverse' : ''
                              }`}
                            >
                              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                              <span className="flex-1">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900" />

                    {/* Right side (empty for spacing) */}
                    <div className={isEven ? 'md:order-2' : ''} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile view (stacked) */}
        <div className="md:hidden space-y-8 mt-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400">{exp.company}</p>
                  </div>
                </div>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
