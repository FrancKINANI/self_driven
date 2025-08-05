'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { BlogPost as BlogPostType } from '@/lib/types';

interface BlogPostProps {
  postId: string;
}

export default function BlogPost({ postId }: BlogPostProps) {
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      try {
        // For static export, we'll use fallback data that matches our markdown files
        const postsData: { [key: string]: BlogPostType } = {
          'the-art-of-learning-complex-systems-alone': {
            id: 'the-art-of-learning-complex-systems-alone',
            slug: 'the-art-of-learning-complex-systems-alone',
            title: "The Art of Learning Complex Systems Alone",
            description: "How I built my own curriculum to master AI, robotics, and blockchain without traditional education.",
            content: `Learning complex technical subjects without formal education or structured programs is both liberating and challenging. Over the past five years, I've developed a systematic approach that has allowed me to master AI, robotics, and blockchain technologies from scratch.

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

## Conclusion

Embarking on the journey of mastering complex systems alone is daunting, but with the right approach, it's entirely achievable. My hope is that by sharing my framework, I can inspire and guide other ambitious autodidacts. Remember, the path of self-education is not a straight line but a winding road filled with discoveries. Embrace the journey.`,
            date: "2024-01-15",
            tags: ["Learning", "Self-Education", "AI", "Robotics"],
            category: "Learning",
            readTime: "8 min read",
            featured: true,
            published: true,
            image: "https://readdy.ai/api/search-image?query=Person%20studying%20complex%20diagrams%20and%20code%20on%20multiple%20monitors%20in%20a%20dark%20room%2C%20books%20about%20AI%20and%20robotics%20scattered%20around%2C%20self-learning%20environment%20with%20neural%20network%20visualizations%20and%20technical%20documentation&width=800&height=400&seq=learning-article-full&orientation=landscape"
          },
          'building-my-first-neural-network-trading-bot': {
            id: 'building-my-first-neural-network-trading-bot',
            slug: 'building-my-first-neural-network-trading-bot',
            title: "Building My First Neural Network Trading Bot",
            description: "The journey of creating an AI-powered trading system from scratch, including the challenges, failures, and eventual success.",
            content: `Building a neural network trading bot was one of my most challenging and rewarding projects. What started as curiosity about algorithmic trading evolved into a sophisticated AI system that consistently generates profits.

## The Beginning

I started with zero knowledge of financial markets or trading algorithms. My background was purely in machine learning, but I was fascinated by the idea of applying AI to financial markets.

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
Financial data is noisy and filled with outliers. I spent months building robust preprocessing pipelines to handle missing data, detect anomalies, and normalize features across different time scales.

### Model Overfitting
My first models achieved 95% accuracy on historical data but failed miserably in live trading. I learned the hard way about the difference between backtesting and forward testing.

### Latency Optimization
In high-frequency trading, milliseconds matter. I optimized the entire pipeline, from data ingestion to order execution, reducing latency from 500ms to under 50ms.

## Results and Lessons

After 18 months of development and testing, the bot achieved:
- 73% win rate on trades
- 24% annual return with 12% maximum drawdown
- Consistent performance across different market conditions

The most important lesson: successful algorithmic trading is 20% machine learning and 80% risk management, data engineering, and system reliability.

## Open Source

I've open-sourced a simplified version of the trading bot to help others learn. The full production system remains proprietary, but the educational version covers all the core concepts.`,
            date: "2024-02-20",
            tags: ["AI", "Trading", "Machine Learning", "Finance"],
            category: "Technical",
            readTime: "12 min read",
            featured: true,
            published: true,
            image: "https://readdy.ai/api/search-image?query=Neural%20network%20trading%20bot%20interface%20with%20cryptocurrency%20charts%2C%20AI%20predictions%2C%20trading%20algorithms%20visualization%2C%20financial%20data%20analysis%20dashboard%20in%20dark%20theme&width=800&height=400&seq=trading-bot-article&orientation=landscape"
          },
          'hello-world': {
            id: 'hello-world',
            slug: 'hello-world',
            title: "Hello World: My First AI Project",
            description: "This is my very first blog post on SelfDriven.ai! Here, I share my journey of building my first neural network from scratch.",
            content: `This is my very first blog post on SelfDriven.ai! Here, I share my journey of building my first neural network from scratch, the challenges I faced, and the lessons learned along the way.

## The Beginning

When I first started learning about artificial intelligence, I was overwhelmed by the complexity of the field. Neural networks, deep learning, machine learning - these terms seemed like magic to me.

## My First Neural Network

I decided to build my first neural network completely from scratch using only NumPy. No TensorFlow, no PyTorch - just pure Python and mathematics.

### The Challenge

Building a neural network from scratch taught me:
- How backpropagation really works
- The importance of proper weight initialization
- Why activation functions matter
- How gradient descent optimizes the network

### The Code

Here's a simplified version of my first neural network:

\`\`\`python
import numpy as np

class NeuralNetwork:
    def __init__(self, layers):
        self.layers = layers
        self.weights = []
        self.biases = []

        for i in range(len(layers) - 1):
            w = np.random.randn(layers[i], layers[i+1]) * 0.1
            b = np.zeros((1, layers[i+1]))
            self.weights.append(w)
            self.biases.append(b)

    def forward(self, X):
        self.activations = [X]

        for i in range(len(self.weights)):
            z = np.dot(self.activations[-1], self.weights[i]) + self.biases[i]
            a = self.sigmoid(z)
            self.activations.append(a)

        return self.activations[-1]

    def sigmoid(self, x):
        return 1 / (1 + np.exp(-np.clip(x, -250, 250)))
\`\`\`

## Lessons Learned

This project taught me that understanding the fundamentals is crucial before moving to high-level frameworks. While TensorFlow and PyTorch are powerful, knowing what happens under the hood makes you a better AI engineer.

## What's Next

Stay tuned for more articles on AI, robotics, and blockchain adventures. I'll be sharing my journey of building increasingly complex systems and the lessons learned along the way.`,
            date: "2025-07-29",
            tags: ["AI", "Learning", "Python", "Neural Networks"],
            category: "Learning",
            readTime: "5 min read",
            featured: false,
            published: true,
            image: "https://readdy.ai/api/search-image?query=First%20AI%20project%20with%20neural%20network%20code%20on%20screen%2C%20beginner%20programmer%20workspace%2C%20learning%20artificial%20intelligence%20setup%20with%20books%20and%20notes&width=800&height=400&seq=hello-world-ai&orientation=landscape"
          },
          'my-journey-into-robotics': {
            id: 'my-journey-into-robotics',
            slug: 'my-journey-into-robotics',
            title: "My Journey Into Robotics: From Code to Hardware",
            description: "My transition from pure software development to robotics was both challenging and incredibly rewarding.",
            content: `My transition from pure software development to robotics was both challenging and incredibly rewarding. Here's how I made the leap from writing code to building physical systems that interact with the real world.

## The Spark

It all started when I watched a Boston Dynamics video of their robots navigating complex terrain. I realized that robotics combines everything I love about technology: AI, computer vision, mechanical engineering, and real-time systems.

## First Steps

### Learning ROS (Robot Operating System)

ROS became my gateway into robotics. The distributed architecture and message-passing system made sense coming from a software background.

Key concepts I mastered:
- Nodes and topics
- Services and actions
- Parameter server
- Transform system (tf2)

### Hardware Fundamentals

Moving from software to hardware required learning entirely new skills:

- **Electronics**: Understanding circuits, sensors, and actuators
- **Mechanical Design**: CAD modeling and 3D printing
- **Control Theory**: PID controllers and feedback systems
- **Real-time Systems**: Dealing with timing constraints

## My First Robot

I built a simple autonomous rover using:
- Raspberry Pi 4 as the main computer
- Arduino for low-level sensor control
- LiDAR sensor for mapping
- Camera for computer vision
- Differential drive system

The robot could navigate autonomously using SLAM (Simultaneous Localization and Mapping) algorithms.

## Challenges Faced

### Hardware Debugging

Unlike software bugs, hardware issues can be much harder to diagnose. A loose wire or faulty sensor can cause hours of debugging.

### Real-world Complexity

Simulations are clean and predictable. The real world is messy, noisy, and full of edge cases your code never anticipated.

### Integration Challenges

Getting all the subsystems to work together reliably was the biggest challenge. Timing issues, communication failures, and hardware limitations all had to be addressed.

## Key Learnings

1. **Start Simple**: Begin with basic functionality and gradually add complexity
2. **Test Everything**: Hardware failures are expensive; thorough testing saves time and money
3. **Embrace Iteration**: Your first design will never be perfect; plan for multiple iterations
4. **Learn from Others**: The robotics community is incredibly helpful and collaborative

## Current Projects

I'm now working on a drone swarm project that combines my software background with advanced robotics concepts. The goal is to have multiple drones collaborate to map large areas autonomously.

## Advice for Beginners

If you're thinking about getting into robotics:

- Start with simulation (Gazebo, Webots)
- Learn ROS/ROS2 thoroughly
- Get comfortable with Linux and command line
- Don't be afraid of hardware - start with simple projects
- Join robotics communities and forums

The journey from software to robotics is challenging but incredibly rewarding. There's something magical about seeing your code come to life in the physical world.

## What's Next

I'm planning to explore more advanced topics like:
- Multi-robot coordination
- Advanced perception algorithms
- Human-robot interaction
- Edge computing for robotics

Stay tuned for more detailed posts about specific robotics projects and the lessons learned along the way!`,
            date: "2024-06-15",
            tags: ["Robotics", "Hardware", "ROS", "Engineering"],
            category: "Technical",
            readTime: "10 min read",
            featured: false,
            published: true,
            image: "https://readdy.ai/api/search-image?query=Robotics%20workshop%20with%20autonomous%20rover%2C%20ROS%20development%20environment%2C%20hardware%20components%2C%20sensors%20and%20actuators%2C%20engineering%20workspace&width=800&height=400&seq=robotics-journey&orientation=landscape"
          }
        };

        const postData = postsData[postId];
        if (!postData) {
          throw new Error('Post not found');
        }

        setPost(postData);
      } catch (error) {
        console.error('Error loading post:', error);
        notFound();
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [postId]);

  if (loading) {
    return (
      <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-400 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading post...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer mb-6"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
        </div>

        <article>
          {post.image && (
            <div className="h-64 md:h-80 overflow-hidden rounded-2xl mb-8 relative">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}

          <header className="mb-8">
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
              <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                {post.category}
              </span>
              <span>{formatDate(post.date)}</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight text-white">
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
                          <svg className="w-4 h-4 mr-3 text-orange-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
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
                return (
                  <p key={index} className="text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-800">
              <h3 className="text-lg font-semibold text-orange-400 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-orange-500/10 text-orange-400 text-sm rounded-full border border-orange-500/20"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}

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