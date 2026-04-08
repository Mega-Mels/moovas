import { Star } from "lucide-react";

export default function Reviews() {
  const testimonials = [
    {
      company: "Lush Haircare",
      text: "Moovas Media transformed our digital presence. Their attention to cinematic detail in our campaigns was unmatched.",
      rating: 5,
      author: "Management Team"
    },
    {
      company: "Drive Eswatini",
      text: "The access control systems they implemented have streamlined our operations significantly. Intelligent and reliable.",
      rating: 5,
      author: "Operations Lead"
    },
    {
      company: "Instacash",
      text: "A perfect blend of creative media and technical expertise. They are our go-to for all digital infrastructure.",
      rating: 5,
      author: "Director"
    },
  ];

  return (
    <section className="py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-sky-400 uppercase tracking-widest text-xs font-bold">Success Stories</span>
          <h2 className="text-4xl font-bold text-white mt-4">Client Impact.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((review, i) => (
            <div 
              key={i} 
              className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover-lift hover:border-sky-500/30 transition-all shadow-lg"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-sky-400 text-sky-400" />
                ))}
              </div>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 italic">"{review.text}"</p>
              <div>
                <p className="text-white font-bold">{review.company}</p>
                <p className="text-slate-500 text-sm">{review.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}