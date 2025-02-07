import { motion } from 'framer-motion';
import { useEffect } from 'react';
import Cal, { getCalApi } from "@calcom/embed-react";
import { Slack, Github, Lightbulb } from 'lucide-react';

export function Pricing() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "essentur-intro" });
      cal("ui", { hideEventTypeDetails: true, layout: "month_view" });
    })();
  }, []);

  return (
    <section id="pricing" className="py-20 sm:py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title at the top */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-20 sm:mb-24 lg:mb-28"
        >
          <h2 className="text-4xl sm:text-5xl font-bold">We Value Speed</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left side - Text content and icons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-24 lg:mt-12"
          >
            <div className="space-y-10 text-base sm:text-lg text-gray-300">
              <p className="leading-relaxed">
                At Essentur, speed is key. After the Strategy Kick-off, we keep things moving by
                communicating primarily through Slack, sharing updates every two days and making
                quick decisions together.
              </p>
              <p className="leading-relaxed">
                We deliver results without delay. The final deliverable includes the code in GitHub
                and access to third-party platforms. For any MVP, we commit to delivering within 30
                days, including revisions that don't alter the core scope.
              </p>
            </div>

            {/* Icons below text */}
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 pt-1">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 sm:p-4 rounded-full bg-blue-500/10">
                  <Slack className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
                </div>
                <span className="text-xs sm:text-sm text-gray-400">Quick Updates</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 sm:p-4 rounded-full bg-gray-500/10">
                  <Github className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                </div>
                <span className="text-xs sm:text-sm text-gray-400">Code Delivery</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-3 sm:p-4 rounded-full bg-yellow-500/10">
                  <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
                </div>
                <span className="text-xs sm:text-sm text-gray-400">Smart Solutions</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative bg-zinc-900 rounded-2xl p-4 sm:p-6 h-[400px] sm:h-[500px] lg:h-[600px] mt-8 lg:mt-0"
          >
            <Cal
              namespace="essentur-intro"
              calLink="mvasilakis/essentur-intro"
              style={{ width: "100%", height: "100%", overflow: "scroll" }}
              config={{ layout: "month_view" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
