import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import Blog from "@/app/models/Blog";
import { getAdminSession } from "@/lib/auth";

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

// GET: Fetch a single blog
export async function GET(
    request: Request,
    { params }: RouteContext
) {
    try {
        const session = await getAdminSession();

        if (!session) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized.",
                },
                { status: 401 }
            );
        }

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid blog ID.",
                },
                { status: 400 }
            );
        }

        await connectToDatabase();

        const blog = await Blog.findById(id).lean();

        if (!blog) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Blog not found.",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            blog,
        });
    } catch (error) {
        console.error("Failed to fetch blog:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch blog.",
            },
            { status: 500 }
        );
    }
}

// PUT: Update an existing blog
export async function PUT(
    request: Request,
    { params }: RouteContext
) {
    try {
        const session = await getAdminSession();

        if (!session) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized.",
                },
                { status: 401 }
            );
        }

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid blog ID.",
                },
                { status: 400 }
            );
        }

        const body = await request.json();

        const {
            title,
            slug,
            excerpt,
            content,
            coverImage,
            category,
            tags,
            author,
            status,
            publishedAt,
            youtubeUrl,
            githubUrl,
            linkedinUrl,
            instagramUrl,
            xUrl,
            readingTime,
        } = body;

        if (
            !title ||
            !slug ||
            !excerpt ||
            !content ||
            !category ||
            !author
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please fill in all required fields.",
                },
                { status: 400 }
            );
        }

        await connectToDatabase();

        const existingBlog = await Blog.findById(id);

        if (!existingBlog) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Blog not found.",
                },
                { status: 404 }
            );
        }

        // Check whether another blog already uses this slug
        const duplicateSlug = await Blog.findOne({
            slug,
            _id: { $ne: id },
        });

        if (duplicateSlug) {
            return NextResponse.json(
                {
                    success: false,
                    message: "A blog with this slug already exists.",
                },
                { status: 409 }
            );
        }

        const wasPublished = existingBlog.status === "published";

        const updateData = {
            title,
            slug,
            excerpt,
            content,
            coverImage,
            category,
            tags: tags || [],
            author,
            status: status || "draft",
            publishedAt:
                status === "published"
                    ? publishedAt ||
                    (wasPublished
                        ? existingBlog.publishedAt
                        : new Date())
                    : undefined,
            youtubeUrl: youtubeUrl || undefined,
            githubUrl: githubUrl || undefined,
            linkedinUrl: linkedinUrl || undefined,
            instagramUrl: instagramUrl || undefined,
            xUrl: xUrl || undefined,
            readingTime: readingTime || 1,
        };

        const updatedBlog = await Blog.findByIdAndUpdate(
            id,
            { $set: updateData },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        return NextResponse.json({
            success: true,
            message: "Blog updated successfully.",
            blog: updatedBlog,
        });
    } catch (error) {
        console.error("Failed to update blog:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to update blog.",
            },
            { status: 500 }
        );
    }
}
