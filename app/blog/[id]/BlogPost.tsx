'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';

const posts = {
  '1': {
    title: "The Art of Learning Complex Systems Alone",
    content: `
Learning complex technical subjects without formal education or structured programs is both liberating and challenging. Over the past five years, I've developed a systematic approach that has allowed me to master AI, robotics, and blockchain technologies from scratch.

## The Framework

My learning methodology is built on three core principles:

### 1. Theory-First Approach
Before writing a single line of code, I spend weeks reading research papers, understanding mathematical foundations, and grasping the historical context. This might seem slow, but it creates a solid foundation that prevents you from hitting walls later.

### 2. Implementation from Scratch
Once I understand the theory, I implement everything from scratch at least once. Want to understand neural networks? Build one with just NumPy. Curious about blockchain? Create your own cryptocurrency. This approach reveals the gaps in your understanding immediately.

### 3. Production Deployment
The final test is always real-world deployment. Academic understanding is different from production knowledge. Deploy your projects, monitor them, handle edge cases, and deal with failures.

## My Learning Stack

- **Research**: arXiv, IEEE papers, technical blogs
- **Implementation**: Jupyter notebooks, small focused projects  
- **Production**: AWS, Docker, monitoring tools
- **Community**: Discord servers, Reddit, Twitter tech communities

## Common Pitfalls

The biggest mistake I made early on was jumping between technologies too quickly. Pick one domain, go deep, then expand. Surface-level knowledge across many areas is less valuable than deep expertise in one.

Another pitfall is avoiding mathematics. You can't truly understand machine learning without linear algebra, or blockchain without cryptography. Embrace the math.

## Results

This approach has led to successful projects generating real revenue and solving actual problems. More importantly, it's built a learning system that adapts to any new technology.

The key is consistency over intensity. One hour of focused learning daily beats weekend coding marathons.
    `,
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Learning",
    image: "https://readdy.ai/api/search-image?query=Person%20studying%20complex%20diagrams%20and%20code%20on%20multiple%20monitors%20in%20a%20dark%20room%2C%20books%20about%20AI%20and%20robotics%20scattered%20around%2C%20self-learning%20environment%20with%20neural%20network%20visualizations%20and%20technical%20documentation&width=800&height=400&seq=learning-post&orientation=landscape"
  },
  '2': {
    title: "Building My First Neural Network Trading Bot",
    content: `
Creating an AI system that trades real money is terrifying and exhilarating. Here's the technical journey of building a neural network that achieved 73% accuracy in cryptocurrency trading.

## Architecture Overview

The system consists of three main components:

### Data Pipeline
- Real-time market data from Binance API
- Technical indicators (RSI, MACD, Bollinger Bands)
- Sentiment analysis from social media
- Order book depth analysis

### Model Architecture
I experimented with several approaches before settling on an LSTM-based architecture with attention mechanisms. The model takes in 168 hours (1 week) of historical data and predicts the next 4-hour price movement.

### Risk Management
The most critical component isn't the AI—it's the risk management. Position sizing, stop-losses, and portfolio diversification rules saved me from catastrophic losses during volatile periods.

## Technical Challenges

### Data Quality
Cryptocurrency markets never sleep, and data quality varies significantly across exchanges. I spent weeks building robust data cleaning pipelines to handle missing data, outliers, and exchange-specific quirks.

### Market Regime Changes
Markets evolve. A model trained on bull market data performs poorly during bear markets. I implemented online learning to adapt to changing market conditions.

### Latency Issues
In crypto trading, milliseconds matter. Moving from a Python prototype to a C++ production system reduced latency from 200ms to 15ms—a game-changer for execution quality.

## Performance Metrics

After 6 months of live trading:
- **Accuracy**: 73% on directional predictions
- **Sharpe Ratio**: 2.1
- **Maximum Drawdown**: 8.3%
- **Total Return**: 24% (vs 12% buy-and-hold)

## Lessons Learned

1. **Start Small**: I began with $100. This taught me everything without significant risk.

2. **Backtesting is Misleading**: Live trading revealed biases I never caught in backtesting.

3. **Psychology Matters**: Even with an automated system, the urge to interfere is strong.

## The Code

The core prediction model is surprisingly simple:

\`\`\`python
model = Sequential([
    LSTM(64, return_sequences=True),
    Attention(),
    LSTM(32),
    Dense(16, activation='relu'),
    Dense(1, activation='sigmoid')
])
\`\`\`

The complexity lies in data preprocessing, feature engineering, and robust production deployment.

This project taught me more about software engineering, statistics, and risk management than any tutorial could.
    `,
    date: "2024-01-10",
    readTime: "12 min read",
    category: "AI",
    image: "https://readdy.ai/api/search-image?query=Neural%20network%20architecture%20diagram%20overlaid%20on%20cryptocurrency%20price%20charts%2C%20code%20snippets%20showing%20trading%20algorithms%2C%20dark%20theme%20with%20orange%20highlights%20and%20financial%20data%20visualization&width=800&height=400&seq=trading-post&orientation=landscape"
  },
  '3': {
    title: "Why I Choose to Stay Anonymous in Tech",
    content: `
In an industry obsessed with personal branding and thought leadership, I've made the deliberate choice to build a reputation through work, not personality. Here's why anonymity is my superpower.

## The Burden of Personal Branding

Personal branding creates pressure to have opinions on everything, to be consistently "on brand," and to optimize for engagement rather than truth. This conflicts with deep technical work that requires focus and intellectual honesty.

When you're anonymous, you can:
- Change your mind without damaging your "brand"
- Take controversial technical positions
- Admit when you don't know something
- Focus purely on the work

## Freedom to Experiment

My anonymous approach allows me to experiment freely. Failed projects don't become public failures tied to my identity. This psychological safety encourages risk-taking and innovation.

I can build projects in areas where I'm a beginner without the pressure of maintaining expertise across all domains. Learning in public is valuable, but learning in private can be more honest.

## Work-First Reputation

In the anonymous tech space, your code speaks first. People evaluate your contributions based on technical merit, not your follower count or conference speaking history.

This creates a pure meritocracy where:
- Code quality determines respect
- Technical insights drive engagement  
- Problem-solving ability builds reputation
- Results matter more than rhetoric

## The Network Effect

Anonymity doesn't mean isolation. I've built strong relationships with other developers through:
- Open source contributions
- Technical forum discussions
- Collaborative projects
- Code reviews and feedback

These relationships are based on mutual technical respect rather than personal connections. They're often deeper and more valuable than surface-level networking.

## Challenges of Anonymity

The approach has downsides:
- Harder to get job opportunities
- Missing out on conference speaking
- No social media amplification
- Reduced visibility for projects

But these tradeoffs are worth it for the mental clarity and focus anonymity provides.

## The Long Game

Building reputation through work is slower but more sustainable. Personal brands can be destroyed overnight. Technical competence, demonstrated through years of consistent output, is much harder to diminish.

Five years from now, I want to be known for the systems I've built, the problems I've solved, and the innovations I've contributed—not for my personal story or social media presence.

The work is the point. Everything else is distraction.
    `,
    date: "2024-01-05",
    readTime: "6 min read",
    category: "Philosophy",
    image: "https://readdy.ai/api/search-image?query=Anonymous%20figure%20silhouette%20working%20on%20computer%20with%20code%20and%20digital%20projects%2C%20mysterious%20tech%20workspace%20with%20glowing%20screens%2C%20privacy%20and%20focus%20concept%20in%20dark%20cyberpunk%20aesthetic&width=800&height=400&seq=anonymous-post&orientation=landscape"
  }
};

interface BlogPostProps {
  postId: string;
}

export default function BlogPost({ postId }: BlogPostProps) {
  const post = posts[postId as keyof typeof posts];
  
  if (!post) {
    notFound();
  }

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8">
          <Link 
            href="/blog"
            className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer mb-6"
          >
            <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center mr-2"></i>
            Back to Blog
          </Link>
        </div>

        <article>
          <div className="h-64 md:h-80 overflow-hidden rounded-2xl mb-8">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <header className="mb-8">
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
              <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                {post.category}
              </span>
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              {post.title}
            </h1>
          </header>

          <div className="prose prose-invert prose-lg max-w-none">
            <div className="text-gray-300 leading-relaxed space-y-6">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-2xl font-bold text-orange-400 mt-8 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-xl font-semibold text-orange-300 mt-6 mb-3">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n').filter(item => item.startsWith('- '));
                  return (
                    <ul key={index} className="space-y-2 ml-4">
                      {items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center mr-3 text-orange-400 mt-1"></i>
                          {item.replace('- ', '')}
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (paragraph.includes('```')) {
                  const codeContent = paragraph.replace(/```\w*\n?/g, '').trim();
                  return (
                    <div key={index} className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <pre className="text-green-400 text-sm">
                        <code>{codeContent}</code>
                      </pre>
                    </div>
                  );
                }
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <p key={index} className="font-semibold text-orange-300">
                      {paragraph.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                if (paragraph.trim()) {
                  return <p key={index}>{paragraph}</p>;
                }
                return null;
              })}
            </div>
          </div>

          <footer className="mt-16 pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-center md:text-left">
                <p className="text-gray-400 mb-2">Enjoyed this article?</p>
                <div className="flex gap-4">
                  <a 
                    href="https://dev.to" 
                    className="inline-flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-code-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    Follow on Dev.to
                  </a>
                  <a 
                    href="https://linkedin.com" 
                    className="inline-flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-black rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-linkedin-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    Connect
                  </a>
                </div>
              </div>
              
              <Link 
                href="/contact"
                className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer"
              >
                Have questions? Let's discuss
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center ml-2"></i>
              </Link>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}