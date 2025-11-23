import { dbConnect } from "@/lib/dbConnect";
import StatLine from "@/lib/models/StatLine";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function DELETE(req, context) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!id)
      return Response.json({ error: "Missing statline id" }, { status: 400 });

    const stat = await StatLine.findById(id);
    if (!stat)
      return Response.json({ error: "Statline not found" }, { status: 404 });

    if (stat.createdBy.toString() !== session.user.id) {
      return Response.json({ error: "Unauthorized" }, { status: 403 });
    }

    await StatLine.findByIdAndDelete(id);
    return Response.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Statline DELETE error:", err);
    return Response.json(
      { error: err.message || "server error" },
      { status: 500 }
    );
  }
}
