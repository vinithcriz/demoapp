package com.mycompany.myapp.domain;

import java.util.UUID;

public class StudentTestSamples {

    public static Student getStudentSample1() {
        return new Student().id("id1").studentName("studentName1").className("className1");
    }

    public static Student getStudentSample2() {
        return new Student().id("id2").studentName("studentName2").className("className2");
    }

    public static Student getStudentRandomSampleGenerator() {
        return new Student()
            .id(UUID.randomUUID().toString())
            .studentName(UUID.randomUUID().toString())
            .className(UUID.randomUUID().toString());
    }
}
