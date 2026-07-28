public class LanguageSupport {
    public String getGreeting(String language) {
        return switch (language) {
            case "hi" -> "नमस्ते!";
            case "mr" -> "नमस्कार!";
            case "bn" -> "নমস্কার!";
            case "ta" -> "வணக்கம்!";
            case "te" -> "నమస్కారం!";
            default -> "Hello!";
        };
    }
}
