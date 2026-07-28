public class DoctorJiResponses {
    public String getAdvice(String symptom, String language) {
        return switch (language) {
            case "hi" -> switch (symptom) {
                case "fever" -> "कम तीव्रता। आराम करें और पानी पियें।";
                case "cough" -> "मध्यम तीव्रता। गर्म तरल पदार्थ लें।";
                case "headache" -> "मध्यम तीव्रता। अंधेरे कमरे में आराम करें।";
                default -> "उच्च तीव्रता। तुरंत सहायता लें।";
            };
            case "mr" -> switch (symptom) {
                case "fever" -> "कमी तीव्रता. आराम करा आणि पाणी घ्या.";
                case "cough" -> "मध्यम तीव्रता. उष्ण द्रव घ्या.";
                case "headache" -> "मध्यम तीव्रता. अंधारात आराम करा.";
                default -> "उच्च तीव्रता. लगेच मदत घ्या.";
            };
            default -> switch (symptom) {
                case "fever" -> "Low urgency. Rest and hydrate.";
                case "cough" -> "Medium urgency. Try warm fluids.";
                case "headache" -> "Medium urgency. Rest in a dark room.";
                default -> "High urgency. Seek help soon.";
            };
        };
    }
}
