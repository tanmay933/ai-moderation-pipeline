package com.tanmay.moderation.ai;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    @Value("${gemini.api-key}")
    private String apiKey;

    public String moderateContent(String text) {

        text = text.toLowerCase();

        // Cheap local moderation first
        if (!(text.contains("kill")
                || text.contains("hate")
                || text.contains("suicide")
                || text.contains("nude")
                || text.contains("scam"))) {

            return "ALLOW";
        }

        // AI moderation only for suspicious content
        Client client = Client.builder()
                .apiKey(apiKey)
                .build();

        String prompt = """
                Analyze this text for harmful content.

                Return ONLY one word:
                ALLOW or BLOCK

                Text:
                """ + text;

        GenerateContentResponse response =
                client.models.generateContent(
                        "gemini-2.5-flash",
                        prompt,
                        null
                );

        return response.text();
    }
}