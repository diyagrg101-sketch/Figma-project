import { motion } from 'motion/react';
import { User, Target, Heart, Zap } from 'lucide-react';

export function About() {
  const strengths = [
    {
      icon: Zap,
      title: 'Work Under Pressure',
      description: 'Ability to maintain composure and efficiency in high-stress situations',
    },
    {
      icon: Target,
      title: 'Strong Multi-tasking',
      description: 'Excel at managing multiple conversations and tasks simultaneously',
    },
    {
      icon: Heart,
      title: 'Quick Learner',
      description: 'Positive attitude and eagerness to learn new skills and adapt',
    },
    {
      icon: User,
      title: 'Customer-Focused',
      description: 'Dedicated to providing exceptional service and building relationships',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Hello! I'm Diya
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                I'm a motivated and customer-focused Bachelor of Information Technology (BIT)
                student based in Pokhara, Nepal. I combine my technical education with
                practical experience in customer service and hospitality.
              </p>
              <p>
                My professional journey has equipped me with strong communication skills,
                problem-solving abilities, and a genuine passion for helping others. Whether
                handling customer inquiries remotely or serving customers in person, I thrive
                on creating positive experiences.
              </p>
              <p>
                I'm seeking opportunities to grow as a Customer Service Representative where
                I can utilize my multitasking abilities, technical knowledge, and dedication
                to excellent service in a professional environment.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Location</h4>
              <p className="text-gray-600 dark:text-gray-400">Macchapokari, Pokhara</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Education</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Bachelor of Information Technology (BIT)
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Focus</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Customer Service & Technology
              </p>
            </div>
          </motion.div>
        </div>

        {/* Key Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Key Strengths
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((strength, index) => {
              const Icon = strength.icon;
              return (
                <motion.div
                  key={strength.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {strength.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {strength.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
