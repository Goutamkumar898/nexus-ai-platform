package com.nexus.lms.service;

import com.nexus.lms.entity.Course;
import com.nexus.lms.entity.StudentProgress;
import com.nexus.lms.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class LmsService {

    private final CourseRepository courseRepository;

    // Adaptive quiz generator: difficulty based on past score
    public List<Map<String, Object>> generateQuiz(String topic, Double lastScore) {
        List<Map<String, Object>> quiz = new ArrayList<>();
        int difficulty = lastScore == null ? 1 : lastScore < 50 ? 1 : lastScore < 75 ? 2 : 3;

        // Question bank keyed by topic and difficulty
        Map<String, List<String[]>> bank = new HashMap<>();
        bank.put("Machine Learning", List.of(
            new String[]{"What does supervised learning require?", "Labeled data", "Unlabeled data", "No data", "Random data", "0"},
            new String[]{"Which algorithm uses decision boundaries?", "SVM", "K-Means", "PCA", "Apriori", "0"},
            new String[]{"What is overfitting?", "Too many parameters for given data", "Underfitting", "Good generalization", "Normalization", "0"}
        ));
        bank.put("Deep Learning", List.of(
            new String[]{"Which function solves vanishing gradient?", "ReLU", "Sigmoid", "Tanh", "Linear", "0"},
            new String[]{"CNN stands for?", "Convolutional Neural Network", "Circular Net", "Computing Net", "Condensed NN", "0"},
            new String[]{"What is backpropagation?", "Gradient calculation via chain rule", "Forward pass", "Activation", "Pooling", "0"}
        ));

        List<String[]> questions = bank.getOrDefault(topic, bank.get("Machine Learning"));
        for (int i = 0; i < Math.min(3, questions.size()); i++) {
            String[] q = questions.get(i);
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("question", q[0]);
            item.put("options", Arrays.asList(q[1], q[2], q[3], q[4]));
            item.put("correctIndex", Integer.parseInt(q[5]));
            item.put("difficulty", difficulty);
            quiz.add(item);
        }
        return quiz;
    }

    // Dropout risk prediction (logistic regression simulation)
    public double predictDropoutRisk(int daysInactive, double completionPct, double quizScore) {
        double risk = 0;
        if (daysInactive > 30) risk += 40;
        else if (daysInactive > 14) risk += 20;
        if (completionPct < 20) risk += 30;
        else if (completionPct < 50) risk += 15;
        if (quizScore < 50) risk += 20;
        else if (quizScore < 70) risk += 10;
        return Math.min(99.0, risk + new Random().nextDouble() * 10);
    }

    // Generate personalized learning path
    public List<String> generateLearningPath(List<String> weakTopics) {
        Map<String, List<String>> prerequisites = Map.of(
            "Deep Learning", List.of("Neural Networks Basics", "Linear Algebra", "Calculus"),
            "Transformers", List.of("Attention Mechanism", "RNNs", "Embeddings"),
            "Backpropagation", List.of("Chain Rule", "Gradient Descent", "Loss Functions")
        );
        List<String> path = new ArrayList<>();
        for (String topic : weakTopics) {
            List<String> prereqs = prerequisites.getOrDefault(topic, List.of());
            path.addAll(prereqs);
            path.add(topic);
        }
        return path;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findByActiveTrue();
    }

    public Course saveCourse(Course course) {
        return courseRepository.save(course);
    }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalCourses", courseRepository.count());
        stats.put("activeCourses", courseRepository.findByActiveTrue().size());
        return stats;
    }
}
