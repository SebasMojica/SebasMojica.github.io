import React from 'react';
import { Link } from 'react-router-dom';
import AsciiText from './AsciiText.jsx';
import DecryptedText from './DecryptedText.jsx';
import './AIProjectsPage.css';

const AIProjectsPage = () => {
  return (
    <div className="ai-projects-page">
      {/* Header Section */}
      <section className="projects-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="projects-header-content">
                <div className="ascii-projects-title">
                  <AsciiText 
                    text="AI PROJECTS"
                    asciiFontSize={8}
                    textFontSize={100}
                    textColor="#5a8dff"
                    planeBaseHeight={5}
                    enableWaves={true}
                  />
                </div>
                <h1 className="page-title">AI Projects</h1>
                <p className="page-subtitle">
                  <DecryptedText 
                    text="Computer vision, classical ML, and applied InfoSec classifiers"
                    speed={60}
                    animateOn="view"
                    delay={500}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CNN drug classification project */}
      <section className="project-section">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-xl-5 col-lg-6">
              <div className="project-images">
                <img 
                  src="/images/cnn_images/cnn_computer_vision_layers.png" 
                  alt="CNN Computer Vision Layers" 
                  className="img-fluid mb-3 rounded"
                />
                <img 
                  src="/images/cnn_images/cnn_data_split_info.png" 
                  alt="CNN Data Split Info" 
                  className="img-fluid mb-3 rounded"
                />
                <img 
                  src="/images/cnn_images/CNN_model_comparison.png" 
                  alt="CNN Model Comparison" 
                  className="img-fluid rounded"
                />
              </div>
            </div>
            <div className="col-xl-5 col-lg-6 offset-xl-1" data-aos="fade-up" data-aos-delay="100">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText 
                      text="CNN drug classification" 
                      animateOn="view" 
                      speed={75}
                    />
                  </h2>
                  <a 
                    href="https://github.com/SebasMojica/Comp351ComputerVisionFinal.git" 
                    target="_blank"
                    className="project-github-link"
                    rel="noopener noreferrer"
                    aria-label="View project on GitHub"
                  >
                    <i className="icon-github"></i>
                  </a>
                </div>
                
                <h3>Overview</h3>
                <p>
                  This project uses a Convolutional Neural Network (CNN) to classify drugs based on the label of the drug.
                  This project was a group project with 3 other students for our final project in our COMP 351 intro to AI course at the Univeristy of San Diego.
                  This project focuses on developing a computer vision model capable of detecting and identifying drug names from images of pharmaceutical packaging. By automating the process of locating and reading drug names, this system could support applications such as:
                </p>
                <ul>
                  <li>Pharmacy inventory management</li>
                  <li>Counterfeit drug detection</li>
                  <li>Automated label verification for hospitals and supply chains</li>
                </ul>
                <p>
                  The core motivation for this project was to apply the Artificial Intelligence (AI) and Deep Learning techniques studied in class to a practical, real-world application within healthcare and pharmacy.
                  The specific objectives of this project were:
                </p>
                <ul>
                  <li>To implement and train a deep learning model, specifically a Convolutional Neural Network (CNN), for the task of Drug Name Recognition</li>
                  <li>To demonstrate proficiency with industry-standard deep learning frameworks, including TensorFlow (the computational engine) and Keras (the high-level API).</li>
                  <li>To systematically evaluate how architectural changes and regularization techniques, such as Dropout, impact model performance.</li>
                </ul>

                <h3>Data Set</h3>
                <p>
                  The data set we used was  <a href="https://www.kaggle.com/datasets/pkdarabi/the-drug-name-detection-dataset" target="_blank" rel="noopener noreferrer">Drug Name Detection Dataset</a> created by <i>Pk Darabi</i> on Kaggle.

                  The data set contained Approximately 1,823 annotated images of pharmaceutical packaging,  which were composed of images of medicine boxes, bottles, and blister packs.
                  
                  The data set was split into:
                </p>
                <ul>
                  <li>a training set, which contained 1276 images and labels</li>
                  <li>a validation set, which contained 365 images and labels</li>
                  <li>a testing set, which contained 182 images and labels</li>
                </ul>

                <h3>Model Architecture</h3>
                <p>
                  Our final model architecture was a Convolutional Neural Network (CNN) with the following layers:
                </p>
                <ul>
                  <li>a convolutional layer with 32 filters, a kernel size of 3x3, and a stride of 1</li>
                  <li>a max pooling layer with a pool size of 2x2</li>
                  <li>a dropout layer with a dropout rate of 0.3</li>
                  <li>a convolutional layer with 32 filters, a kernel size of 3x3, and a stride of 1</li>
                  <li>a max pooling layer with a pool size of 2x2</li>
                  <li>a dropout layer with a dropout rate of 0.3</li>
                  <li>a convolutional layer with 128 filters, a kernel size of 3x3, and a stride of 1</li>
                  <li>a max pooling layer with a pool size of 2x2</li>
                  <li>a dropout layer with a dropout rate of 0.25</li>
                </ul>
                <p>
                  The model was trained for 10 epochs with a batch size of 46.
                  The model was evaluated on the testing set and the results were as follows:
                </p>
                <ul>
                  <li>Validation Accuracy: 0.7005</li>
                  <li>Validation Loss: 0.8374</li>
                </ul>

                <h3>My Role</h3>
                <p>
                  I was responsible for implementing the model architecture and training the model, as well as evaluating the model and writing the report.
                  I was also responsible for uploading, and maintaining the code on GitHub.
                </p>

                <h3>Key Takeaways</h3>
                <ul>
                  <li>Computer Vision and Deep Learning</li>
                  <li>TensorFlow and Keras</li>
                  <li>Convolutional Neural Networks</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">TensorFlow</span>
                  <span className="tech-tag">Keras</span>
                  <span className="tech-tag">Computer Vision</span>
                  <span className="tech-tag">Deep Learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spam Dataset / Bayesian spam classification */}
      <section className="project-section alt">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText text="Spam Dataset & Bayesian Classification" animateOn="view" speed={75} />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Built and evaluated a Bayesian SMS spam classifier on the SMS Spam Collection dataset
                  (5,574 ham/spam messages). The notebook covers dataset download, cleaning, exploration,
                  and training a Multinomial Naive Bayes pipeline for text-based spam filtering.
                </p>

                <h3>Approach</h3>
                <ul>
                  <li>Loaded the public SMS Spam Collection corpus and inspected class balance, missing values, and duplicates</li>
                  <li>Preprocessed messages with tokenization, stopword handling, and stemming helpers</li>
                  <li>Vectorized text and trained a scikit-learn Naive Bayes classification pipeline</li>
                </ul>

                <h3>Key Takeaways</h3>
                <ul>
                  <li>Classical NLP pipelines remain strong baselines for spam and phishing-like triage</li>
                  <li>Careful preprocessing and dataset hygiene matter as much as model choice</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">Naive Bayes</span>
                  <span className="tech-tag">NLTK</span>
                  <span className="tech-tag">scikit-learn</span>
                  <span className="tech-tag">SMS Spam Collection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sentiment Analysis */}
      <section className="project-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText text="Sentiment Analysis on IMDB Reviews" animateOn="view" speed={75} />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Trained a binary sentiment classifier on the IMDB movie review dataset (50,000 labeled reviews).
                  The same bag-of-words / linear classifier pattern transfers to InfoSec text tasks such as
                  content moderation and phishing-like triage.
                </p>

                <h3>Approach</h3>
                <ul>
                  <li>Verified balanced train/test splits and inspected HTML noise in raw reviews</li>
                  <li>Vectorized raw text with TF-IDF (unigrams + bigrams) and classified with LinearSVC</li>
                  <li>Tuned regularization with cross-validation and persisted a full sklearn Pipeline for inference</li>
                </ul>

                <h3>Results</h3>
                <ul>
                  <li>Targeted strong held-out accuracy (about 90%+ on the evaluation set used for validation)</li>
                  <li>TF-IDF + LinearSVC outperformed an earlier Multinomial Naive Bayes + counts baseline</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">TF-IDF</span>
                  <span className="tech-tag">LinearSVC</span>
                  <span className="tech-tag">GridSearchCV</span>
                  <span className="tech-tag">IMDB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Malware Classification */}
      <section className="project-section alt">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText text="Malware Image Classification" animateOn="view" speed={75} />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Implemented malware family classification using the Malimg dataset: 9,339 grayscale images
                  across 25 malware families, where each image encodes a Windows PE binary byte-for-byte as pixel intensity.
                  Working from images avoids handling live malicious binaries directly.
                </p>

                <h3>Approach</h3>
                <ul>
                  <li>Explored class distribution across malware families and visual patterns in PE-byte images</li>
                  <li>Trained an image-based ML classifier following the Malimg malware-image classification approach</li>
                  <li>Used family-folder structure and grayscale PNG representations for supervised learning</li>
                </ul>

                <h3>Key Takeaways</h3>
                <ul>
                  <li>Binary structure can leave visible texture that ML models learn as family signatures</li>
                  <li>Image-based malware workflows reduce operational risk during model development</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">Malimg</span>
                  <span className="tech-tag">Computer Vision</span>
                  <span className="tech-tag">Malware Families</span>
                  <span className="tech-tag">PyTorch / ML</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Network Anomaly Detection */}
      <section className="project-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText text="Network Anomaly Detection" animateOn="view" speed={75} />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Built a Random Forest classifier for network anomaly / intrusion detection on the NSL-KDD dataset.
                  The notebook focuses on loading structured connection features, preprocessing, training an ensemble
                  of decision trees, and evaluating detection performance.
                </p>

                <h3>Approach</h3>
                <ul>
                  <li>Mapped NSL-KDD columns for network statistics, protocol/service fields, and attack labels</li>
                  <li>Preprocessed high-dimensional connection features for supervised anomaly classification</li>
                  <li>Trained and evaluated a RandomForestClassifier with train/test splits and standard metrics</li>
                </ul>

                <h3>Key Takeaways</h3>
                <ul>
                  <li>Ensemble trees handle mixed categorical/numeric network features well for intrusion signals</li>
                  <li>Feature hygiene and label mapping are critical before model comparison on NSL-KDD</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">Random Forest</span>
                  <span className="tech-tag">NSL-KDD</span>
                  <span className="tech-tag">Anomaly Detection</span>
                  <span className="tech-tag">scikit-learn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional AI Projects */}
      <section className="project-section alt">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="empty-state-content">
                <div className="empty-state-icon">
                  <i className="icon-grid"></i>
                </div>
                <h2 className="empty-state-title">Additional AI Work</h2>
                <p className="empty-state-description">
                  Beyond these notebooks, I also trained and fine-tuned a YOLO object detection model
                  for custom, real-time detection tasks in independent research from 2024 to 2025.
                </p>
                <p className="empty-state-note">
                  Related AI security / red-team work lives on the AI Security projects page.
                </p>
                <div className="project-tech">
                  <span className="tech-tag">YOLO</span>
                  <span className="tech-tag">Computer Vision</span>
                  <span className="tech-tag">Model Fine-Tuning</span>
                </div>
                <div className="empty-state-actions">
                  <Link to="/projects/ai-security" className="btn btn-primary btn-lg">
                    View AI Security
                  </Link>
                  <Link to="/projects" className="btn btn-outline-primary btn-lg">
                    Back to Projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="projects-cta">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center" data-aos="fade-up">
              <h2>Interested in Working Together?</h2>
              <p>
                I'm always excited to take on new challenges and collaborate on interesting projects. 
                Let's discuss how we can work together!
              </p>
              <div className="cta-buttons">
                <Link to="/projects" className="btn btn-primary btn-lg">
                  View All Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIProjectsPage;

