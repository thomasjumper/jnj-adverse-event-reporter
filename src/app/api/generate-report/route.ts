import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      patientInitials,
      patientAge,
      patientSex,
      productName,
      ndc,
      eventDate,
      eventDescription,
      severity,
      outcome,
      reporterName,
      reporterTitle,
    } = body;

    if (
      !patientInitials ||
      !patientAge ||
      !patientSex ||
      !productName ||
      !eventDate ||
      !eventDescription ||
      !severity ||
      !outcome ||
      !reporterName ||
      !reporterTitle
    ) {
      return Response.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    const prompt = `You are an expert pharmaceutical safety specialist helping draft an FDA MedWatch Form 3500A adverse event report.

Given the following adverse event information, generate a complete draft report.

PATIENT INFORMATION:
- Initials: ${patientInitials}
- Age: ${patientAge}
- Sex: ${patientSex}

PRODUCT INFORMATION:
- Product Name: ${productName}
- NDC#: ${ndc || "Not provided"}

EVENT INFORMATION:
- Date of Event: ${eventDate}
- Severity Reported: ${severity}
- Outcome: ${outcome}
- Description: ${eventDescription}

REPORTER:
- Name: ${reporterName}
- Title: ${reporterTitle}

Please respond with ONLY valid JSON in this exact format (no markdown, no code fences):
{
  "medwatchDraft": "A complete MedWatch 3500A-style report with all standard sections (Patient Information, Adverse Event, Suspect Product, Reporter Information) filled out using the data above. Use formal FDA reporting language. Include section headers.",
  "severityClassification": "One of: Critical, High, Moderate, Low — based on the event description and reported severity",
  "followUpRecommendations": ["Array of 3-5 specific follow-up actions the safety team should take, such as additional patient monitoring, causality assessment, signal detection review, etc."],
  "summary": "A 1-2 sentence clinical summary of the adverse event for the safety team dashboard."
}`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      messages: [{ role: "user", content: prompt }],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";

    const parsed = JSON.parse(text);

    return Response.json(parsed);
  } catch (err: unknown) {
    console.error("Report generation error:", err);
    const message =
      err instanceof Error ? err.message : "Failed to generate report";
    return Response.json({ error: message }, { status: 500 });
  }
}
