import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

const accuracyLevels = [
  {
    icon: CheckCircle2,
    title: 'High Accuracy (85% and Above)',
    description: 'If the facial recognition system confirms a match with over 85% accuracy, the purchase can be completed automatically. No need for manual intervention—your customer enjoys a smooth, quick checkout experience.',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20'
  },
  {
    icon: AlertCircle,
    title: 'Medium Accuracy (50%–84%)',
    description: 'In cases where the match is between 50% and 84%, a notification could be sent to the customer asking them to double-check the photo they uploaded or provide additional verification. This could include asking the customer to take a live selfie or upload a clearer photo to improve the match.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/20'
  },
  {
    icon: XCircle,
    title: 'Low Accuracy (Below 50%)',
    description: 'If the match falls below 50%, the system can notify the customer that their ID might not meet the required age criteria and suggest they seek consent from an adult to complete the purchase. This reduces the likelihood of errors while maintaining a seamless experience for eligible customers.',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20'
  }
];

export function NextSteps() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Next Steps: Building a Semi-Autonomous Verification Flow</h2>
          <p className="text-muted-foreground">
            AgeCheck Spotter can also be the base for additional customisation in order to provide different actions based on the accuracy of the match between the uploaded ID and the customer's photo.
          </p>
          <p className="text-muted-foreground mt-4">
            This percentage-based system gives you more control without adding complexity.
          </p>
        </motion.div>

        <div className="space-y-6">
          {accuracyLevels.map((level, index) => (
            <motion.div
              key={level.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 rounded-xl border ${level.borderColor} ${level.bgColor}`}
            >
              <div className="flex items-start gap-4">
                <level.icon className={`h-6 w-6 ${level.color} shrink-0 mt-1`} />
                <div>
                  <h3 className="font-semibold mb-2">{level.title}</h3>
                  <p className="text-muted-foreground">{level.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-muted-foreground mt-8"
        >
          These accuracy-based layers protect your business while maintaining a seamless experience for eligible customers.
        </motion.p>
      </div>
    </section>
  );
}